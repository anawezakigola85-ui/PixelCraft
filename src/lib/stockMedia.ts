/**
 * Stock photo/video search.
 *
 * The browser only sends the search term. Pexels and Pixabay API keys live in
 * the backend environment; the backend normalizes every result and attaches
 * the creator, licence and source page so attribution stays with the clip.
 */

import { apiUrl } from './api'
import { getCsrfToken } from './auth'

export type StockProvider = 'pexels' | 'pixabay'
export type StockMediaType = 'photo' | 'video'

export interface StockMedia {
  id: string
  provider: StockProvider
  kind: 'image' | 'video'
  title: string
  src: string
  poster?: string
  width: number
  height: number
  duration?: number
  creator: string
  license: string
  licenseUrl?: string
  sourceUrl: string
}

export interface StockSearchResult {
  items: StockMedia[]
  page: number
  hasMore: boolean
}

function text(value: unknown, fallback = ''): string {
  return typeof value === 'string' ? value : fallback
}

function normalizeItem(raw: unknown): StockMedia | null {
  if (!raw || typeof raw !== 'object') return null
  const item = raw as Record<string, unknown>
  const src = text(item.src)
  if (!/^https?:\/\//i.test(src)) return null
  const provider = item.provider === 'pixabay' ? 'pixabay' : 'pexels'
  return {
    id: text(item.id),
    provider,
    kind: item.kind === 'video' ? 'video' : 'image',
    title: text(item.title, 'Stock media').slice(0, 140),
    src,
    poster: /^https?:\/\//i.test(text(item.poster)) ? text(item.poster) : undefined,
    width: Number(item.width) || 0,
    height: Number(item.height) || 0,
    duration: Number(item.duration) || undefined,
    creator: text(item.creator, 'Unknown creator').slice(0, 140),
    license: text(item.license, 'Stock licence').slice(0, 80),
    licenseUrl: /^https?:\/\//i.test(text(item.licenseUrl)) ? text(item.licenseUrl) : undefined,
    sourceUrl: /^https?:\/\//i.test(text(item.sourceUrl)) ? text(item.sourceUrl) : src,
  }
}

export async function searchStockMedia(opts: {
  provider: StockProvider
  query: string
  type: StockMediaType
  page?: number
}): Promise<StockSearchResult> {
  const params = new URLSearchParams({
    provider: opts.provider,
    q: opts.query.trim(),
    type: opts.type,
    page: String(opts.page || 1),
  })

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 20_000)
  try {
    const response = await fetch(apiUrl(`/api/media/search?${params.toString()}`), {
      cache: 'no-store',
      signal: controller.signal,
      headers: { Accept: 'application/json', Authorization: getCsrfToken() },
    })
    const data = (await response.json().catch(() => ({}))) as {
      items?: unknown[]
      page?: number
      hasMore?: boolean
      error?: string
    }
    if (!response.ok) {
      throw new Error(data.error || `Stock search failed (${response.status}).`)
    }
    const items = Array.isArray(data.items)
      ? data.items.map(normalizeItem).filter((item): item is StockMedia => Boolean(item))
      : []
    return {
      items,
      page: Number(data.page) || opts.page || 1,
      hasMore: Boolean(data.hasMore),
    }
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      throw new Error('The stock media provider took too long to answer. Try again.')
    }
    throw error instanceof Error ? error : new Error('Could not search stock media.')
  } finally {
    clearTimeout(timer)
  }
}
