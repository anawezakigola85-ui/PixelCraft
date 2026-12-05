/**
 * Remote template catalogue.
 *
 * The bundled templates always work offline. This store additionally fetches
 * extra templates from the backend (`/api/catalog`) so the library can grow
 * without shipping a new frontend build. A cached copy is kept in
 * localStorage, and a newer catalogue version raises the update banner.
 */

import { useMemo } from 'react'
import { create } from 'zustand'
import { apiUrl } from '../lib/api'
import { makeTemplate } from '../data/templateFactory'
import { TEMPLATES } from '../data/templates'
import type { AspectRatio, Template, TemplateMedia } from '../lib/types'

const CACHE_KEY = 'pixelcraft:remote-catalog'
const CACHE_MAX_AGE = 7 * 24 * 60 * 60 * 1000
const ASPECTS: AspectRatio[] = ['16:9', '9:16', '1:1', '4:5']

interface RawCatalogMedia {
  kind?: string
  src?: string
  poster?: string
  title?: string
  creator?: string
  license?: string
  licenseUrl?: string
  sourceUrl?: string
}

interface RawCatalogTemplate {
  id?: string
  name?: string
  description?: string
  category?: string
  style?: string
  aspectRatio?: string
  background?: string
  colors?: string[]
  text?: string[]
  media?: RawCatalogMedia
  enabled?: boolean
}

interface RawCatalog {
  version?: string
  updatedAt?: string
  templates?: RawCatalogTemplate[]
}

interface CachedCatalog extends RawCatalog {
  fetchedAt: number
}

function httpUrl(value?: string): string | undefined {
  if (typeof value !== 'string' || !/^https?:\/\//i.test(value)) return undefined
  return value
}

function normalizeMedia(raw?: RawCatalogMedia): TemplateMedia | undefined {
  const src = httpUrl(raw?.src)
  if (!raw || !src) return undefined
  return {
    kind: raw.kind === 'video' ? 'video' : 'image',
    src,
    poster: httpUrl(raw.poster),
    title: (raw.title || 'Licensed stock media').slice(0, 140),
    creator: (raw.creator || 'Unknown creator').slice(0, 140),
    license: (raw.license || 'Licensed for reuse').slice(0, 80),
    licenseUrl: httpUrl(raw.licenseUrl),
    sourceUrl: httpUrl(raw.sourceUrl) || src,
  }
}

function toTemplate(raw: RawCatalogTemplate): Template | null {
  if (!raw || raw.enabled === false) return null
  const id = String(raw.id || '').trim()
  const name = String(raw.name || '').trim()
  if (!id || !name) return null
  if (!id.startsWith('remote-')) return null

  const aspect: AspectRatio = ASPECTS.includes(raw.aspectRatio as AspectRatio)
    ? (raw.aspectRatio as AspectRatio)
    : '9:16'
  const colors = (Array.isArray(raw.colors) ? raw.colors : [])
    .filter((color) => typeof color === 'string' && /^#[0-9a-f]{3,8}$/i.test(color))
    .slice(0, 4)
  const text = (Array.isArray(raw.text) ? raw.text : [])
    .filter((line) => typeof line === 'string' && line.trim())
    .map((line) => line.slice(0, 48))
    .slice(0, 5)

  const template = makeTemplate(
    id,
    name.slice(0, 80),
    String(raw.category || 'Remote').slice(0, 40),
    String(raw.style || 'Studio').slice(0, 60),
    text.length ? text : [name],
    colors.length ? colors : ['#7C3AED', '#00E5FF'],
    aspect,
  )

  return {
    ...template,
    description: String(raw.description || template.description).slice(0, 160),
    background: /^#[0-9a-f]{3,8}$/i.test(String(raw.background || ''))
      ? String(raw.background)
      : template.background,
    media: normalizeMedia(raw.media) || template.media,
  }
}

function hydrate(raw: RawCatalog): Template[] {
  if (!Array.isArray(raw.templates)) return []
  return raw.templates.map(toTemplate).filter((template): template is Template => Boolean(template))
}

function readCache(): { version: string; templates: Template[] } | null {
  try {
    const parsed = JSON.parse(localStorage.getItem(CACHE_KEY) || '') as CachedCatalog
    if (!parsed || typeof parsed !== 'object') return null
    if (!parsed.fetchedAt || Date.now() - parsed.fetchedAt > CACHE_MAX_AGE) return null
    const templates = hydrate(parsed)
    if (!templates.length) return null
    return { version: String(parsed.version || 'cached'), templates }
  } catch {
    return null
  }
}

function writeCache(raw: RawCatalog) {
  try {
    const cached: CachedCatalog = {
      version: String(raw.version || '0'),
      updatedAt: raw.updatedAt,
      templates: Array.isArray(raw.templates) ? raw.templates : [],
      fetchedAt: Date.now(),
    }
    localStorage.setItem(CACHE_KEY, JSON.stringify(cached))
  } catch {
    // Storage can be full or disabled in private mode; the live fetch still works.
  }
}

async function fetchJson(path: string): Promise<RawCatalog> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 9_000)
  try {
    const response = await fetch(apiUrl(path), {
      cache: 'no-store',
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    })
    if (!response.ok) throw new Error(`Catalogue request failed (${response.status})`)
    return (await response.json()) as RawCatalog
  } finally {
    clearTimeout(timer)
  }
}

interface CatalogState {
  templates: Template[]
  version: string
  loaded: boolean
  loading: boolean
  error: string
  updateAvailable: boolean
  latestVersion: string
  dismissedVersion: string
  lastChecked: number
  load: (force?: boolean) => Promise<void>
  checkForUpdate: () => Promise<void>
  dismissUpdate: () => void
}

let inflight: Promise<void> | null = null

export const useCatalog = create<CatalogState>()((set, get) => ({
  templates: [],
  version: '',
  loaded: false,
  loading: false,
  error: '',
  updateAvailable: false,
  latestVersion: '',
  dismissedVersion: '',
  lastChecked: 0,

  load: async (force = false) => {
    if (inflight) return inflight
    if (!force && get().loaded) return

    const run = (async () => {
      set({ loading: true, error: '' })
      try {
        const raw = await fetchJson('/api/catalog')
        const templates = hydrate(raw)
        set({
          templates,
          version: String(raw.version || '0'),
          loaded: true,
          loading: false,
          error: '',
          updateAvailable: false,
          latestVersion: String(raw.version || '0'),
          dismissedVersion: '',
          lastChecked: Date.now(),
        })
        writeCache(raw)
      } catch (error) {
        const cached = readCache()
        if (cached) {
          set({
            templates: cached.templates,
            version: cached.version,
            loaded: true,
            loading: false,
            error: '',
            lastChecked: Date.now(),
          })
        } else {
          set({
            loading: false,
            error: error instanceof Error ? error.message : 'Could not load the remote catalogue.',
            lastChecked: Date.now(),
          })
        }
      } finally {
        inflight = null
      }
    })()

    inflight = run
    return run
  },

  checkForUpdate: async () => {
    const current = get()
    try {
      const info = await fetchJson('/api/catalog/version')
      const version = String(info.version || '')
      set({ lastChecked: Date.now() })
      if (!version || version === '0' || version === current.version) return
      if (!current.loaded) {
        await get().load()
        return
      }
      if (version !== current.dismissedVersion) {
        set({ updateAvailable: true, latestVersion: version })
      }
    } catch {
      // Offline / backend asleep: keep working with the cached catalogue.
    }
  },

  dismissUpdate: () => {
    set({ updateAvailable: false, dismissedVersion: get().latestVersion })
  },
}))

/** Bundled templates plus remote templates, with remote ids taking priority. */
export function useTemplates(): Template[] {
  const remote = useCatalog((state) => state.templates)
  return useMemo(() => {
    const remoteIds = new Set(remote.map((template) => template.id))
    return [...remote, ...TEMPLATES.filter((template) => !remoteIds.has(template.id))]
  }, [remote])
}
