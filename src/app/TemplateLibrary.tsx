import { useEffect, useMemo, useRef, useState } from 'react'
import { Search, Filter, Star, LayoutGrid, Sparkles, Infinity as InfinityIcon, Volume2, VolumeX } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import StockSearchPanel from '../components/stock/StockSearchPanel'
import { useTemplates } from '../store/catalogStore'
import { applyTemplate, createProjectFromStock } from '../lib/templates'
import { generateTemplates } from '../lib/templateGenerator'
import { resolveTemplateMusic } from '../data/templateMusic'
import { useLocation } from './Router'
import { useUI } from '../store/ui'
import { useSettings } from '../store/settings'
import { useTemplateSound } from '../store/templateSound'
import type { Language } from '../lib/i18n'
import { t } from '../lib/i18n'
import type { Template } from '../lib/types'
import { cn } from '../lib/utils'
import TemplateThumbnail from '../components/ui/TemplateThumbnail'

const CATEGORIES = [
  'All', 'TikTok', 'Canva', 'CapCut', 'Instagram', 'YouTube', 'Reels', 'Shorts', 'Music', 'Cinematic',
  'Business', 'Marketing', 'Education', 'Gaming', 'Sports', 'Fashion', 'Birthday',
  'Event', 'Travel', 'Motivation', 'Quotes', 'Ads',
]

/**
 * Blend the endless designs into the curated packs without moving cards that
 * were already on screen: one generated template after every `every` curated
 * ones, with the rest appended (and appended again on every "load more").
 */
function mixTemplates(base: Template[], extra: Template[], every = 4): Template[] {
  if (!extra.length) return base
  const result: Template[] = []
  let next = 0
  base.forEach((template, index) => {
    result.push(template)
    if ((index + 1) % every === 0 && next < extra.length) result.push(extra[next++])
  })
  while (next < extra.length) result.push(extra[next++])
  return result
}

function TemplateTile({ tp, hero = false, onOpen }: { tp: Template; hero?: boolean; onOpen: (tp: Template) => void }) {
  const music = tp.music || resolveTemplateMusic(tp)
  return (
    <button
      className={cn(
        'group glass rounded-2xl p-0 text-left hover:border-[var(--color-accent-3)] hover:translate-y-[-3px] transition-all overflow-hidden',
        hero && 'md:col-span-2 lg:col-span-2',
      )}
      onClick={() => onOpen(tp)}
      title={`Open "${tp.name}" in the editor`}
    >
      <div className="relative">
        <TemplateThumbnail template={tp} showTitle={false} className="aspect-[4/5] w-full" />
        <span className="absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-black/65 px-3 py-1 text-center text-[10px] font-semibold text-white opacity-0 group-hover:opacity-100 transition">
          Use template →
        </span>
      </div>
      <div className="p-3 border-t border-[var(--color-border)]">
        <p className="text-sm font-medium truncate">{tp.name}</p>
        <p className="text-[10px] text-[var(--color-text-muted)] truncate">
          {tp.style} · {tp.aspectRatio} · {tp.elements.filter((el) => el.type === 'text').length} text layers
        </p>
        <p
          className="mt-0.5 text-[10px] text-[var(--color-text-muted)] truncate"
          title={`Music: ${music.title} — ${music.creator} (${music.license})`}
        >
          ♪ {music.title} · {music.creator}
        </p>
      </div>
    </button>
  )
}

export default function TemplateLibrary() {
  const location = useLocation()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState(() => {
    const fromUrl = new URLSearchParams(window.location.search).get('category') || 'All'
    return CATEGORIES.includes(fromUrl) ? fromUrl : 'All'
  })
  const [showAllCategories, setShowAllCategories] = useState(false)
  const [generatedCount, setGeneratedCount] = useState(40)
  const loadMoreRef = useRef<HTMLDivElement | null>(null)
  const lastAutoLoadRef = useRef(0)
  const templates = useTemplates()
  const featured = useMemo(() => templates.slice(0, 4), [templates])
  const langVal = useSettings((s) => s.language) as Language
  const { setSearchQuery } = useUI()
  const soundEnabled = useTemplateSound((state) => state.enabled)
  const toggleSound = useTemplateSound((state) => state.toggle)

  // Searching scans a wider slice of the endless library, while normal
  // browsing loads 40 at a time for speed.
  const generatedTarget = search.trim() ? Math.min(Math.max(generatedCount, 120), 240) : generatedCount
  const allTemplates = useMemo(
    () => mixTemplates(templates, generateTemplates(generatedTarget)),
    [templates, generatedTarget],
  )

  const supportsEndless = search.trim() === '' && ['All', 'TikTok', 'CapCut'].includes(category)

  useEffect(() => {
    if (!supportsEndless) return
    const node = loadMoreRef.current
    if (!node || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        const now = Date.now()
        if (now - lastAutoLoadRef.current < 1200) return
        lastAutoLoadRef.current = now
        setGeneratedCount((count) => count + 40)
      },
      { rootMargin: '900px 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [supportsEndless, category])

  useEffect(() => setSearchQuery(''), [setSearchQuery])
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get('category')
    if (fromUrl) setCategory(CATEGORIES.includes(fromUrl) ? fromUrl : 'All')
  }, [location])

  const filtered = useMemo(
    () =>
      allTemplates.filter((tp) => {
        const catOk = category === 'All' || tp.category.toLowerCase() === category.toLowerCase()
        // Accept the common misspelling "cupcut" as well as "capcut".
        const s = search.trim().toLowerCase().replace(/cup[\s-]?cut/g, 'capcut')
        const nameOk =
          tp.name.toLowerCase().includes(s) ||
          tp.style.toLowerCase().includes(s) ||
          tp.category.toLowerCase().includes(s) ||
          tp.elements.some((el) => (el.text || '').toLowerCase().includes(s))
        return catOk && (s ? nameOk : true)
      }),
    [search, category, allTemplates],
  )

  const visibleCategories = showAllCategories ? CATEGORIES : CATEGORIES.slice(0, 8)

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
      <header className="sticky top-0 z-10 glass-strong border-b border-[var(--color-border)] px-8 py-5">
        <div className="mx-auto max-w-7xl flex items-center gap-4">
          <button onClick={() => (window.location.pathname = '/')} className="text-[var(--color-text)] text-sm">
            ← Dashboard
          </button>
          <div className="flex items-center gap-2">
            <Search className="h-4 w-4 text-[var(--color-text-muted)]" />
            <h1 className="font-display text-2xl font-bold">Template Library</h1>
          </div>
          <div className="relative ml-auto w-72">
            <Input
              placeholder={t(langVal, 'search')}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full"
            />
          </div>
          <Button
            variant={soundEnabled ? 'accent' : 'secondary'}
            size="sm"
            onClick={toggleSound}
            title={soundEnabled ? 'Turn off template music previews' : 'Play template music when hovering'}
            className="text-xs"
          >
            {soundEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">Sound {soundEnabled ? 'on' : 'off'}</span>
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-8 py-8 space-y-10">
        <StockSearchPanel
          onUse={async (media) => {
            await createProjectFromStock(media)
          }}
        />

        <section>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2 text-sm text-[var(--color-text-muted)]">
              <Filter className="h-4 w-4" />
              <span>{filtered.length} templates loaded</span>
              {supportsEndless && (
                <span className="hidden items-center gap-1 rounded-full bg-[var(--color-accent-2)]/10 px-2 py-0.5 text-[10px] font-semibold text-[var(--color-accent-2)] sm:flex">
                  <InfinityIcon className="h-3 w-3" /> endless TikTok &amp; CapCut
                </span>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {visibleCategories.map((c) => (
                <Button
                  key={c}
                  variant={category === c ? 'accent' : 'secondary'}
                  size="sm"
                  className="text-xs"
                  onClick={() => setCategory(c)}
                >
                  {c}
                </Button>
              ))}
              <Button
                variant="secondary"
                size="sm"
                className="text-xs"
                onClick={() => setShowAllCategories((v) => !v)}
              >
                {showAllCategories ? '− less' : '+ more'}
              </Button>
            </div>
          </div>

          {category === 'All' && search === '' && featured[0] && featured[1] && (
            <div className="grid md:grid-cols-2 gap-3 mb-10">
              <button
                className="glass rounded-2xl p-3 flex gap-4 text-left cursor-pointer hover:border-[var(--color-accent-3)] transition-all"
                onClick={() => void applyTemplate(featured[0])}
              >
                <TemplateThumbnail template={featured[0]} showTitle={false} compact className="h-24 w-24 shrink-0 rounded-xl" />
                <div className="min-w-0 py-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Star className="h-4 w-4 text-[var(--color-warning)]" />
                    <h3 className="font-display font-semibold truncate">Featured — {featured[0].name}</h3>
                  </div>
                  <p className="text-sm text-[var(--color-text-muted)]">{featured[0].style}</p>
                  <p className="text-[10px] text-[var(--color-accent-2)] mt-2">Click to open in editor →</p>
                </div>
              </button>
              <button
                className="glass rounded-2xl p-3 flex gap-4 text-left cursor-pointer hover:border-[var(--color-accent-3)] transition-all"
                onClick={() => void applyTemplate(featured[1])}
              >
                <TemplateThumbnail template={featured[1]} showTitle={false} compact className="h-24 w-24 shrink-0 rounded-xl" />
                <div className="min-w-0 py-1">
                  <div className="flex items-center gap-2 mb-2">
                    <LayoutGrid className="h-4 w-4 text-[var(--color-accent-2)]" />
                    <h3 className="font-display font-semibold truncate">Recommended — {featured[1].name}</h3>
                  </div>
                  <p className="text-sm text-[var(--color-text-muted)]">{featured[1].style}</p>
                  <p className="text-[10px] text-[var(--color-accent-2)] mt-2">Click to open in editor →</p>
                </div>
              </button>
            </div>
          )}

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filtered.map((tp) => (
              <TemplateTile key={tp.id} tp={tp} onOpen={(template) => void applyTemplate(template)} />
            ))}
          </div>
          {filtered.length === 0 && (
            <div className="text-center py-16 text-[var(--color-text-muted)] flex flex-col items-center gap-3">
              <Sparkles className="h-6 w-6" />
              <p className="text-sm">No template matches that search. Try another word or category.</p>
            </div>
          )}

          {supportsEndless && (
            <div ref={loadMoreRef} className="mt-8 flex flex-col items-center gap-2 pb-4">
              <Button
                variant="secondary"
                size="sm"
                className="text-xs"
                onClick={() => setGeneratedCount((count) => count + 40)}
              >
                Load 40 more templates
              </Button>
              <p className="text-[11px] text-[var(--color-text-muted)]">
                Scroll for more — fresh TikTok &amp; CapCut designs load automatically, each with real licensed media.
              </p>
            </div>
          )}
        </section>
      </main>
    </div>
  )
}
