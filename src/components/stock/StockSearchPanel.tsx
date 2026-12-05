/**
 * Real stock photo/video search, usable anywhere in the app.
 *
 * The search itself runs on the backend (`/api/media/search`), so Pexels and
 * Pixabay keys never reach the browser. Every result keeps its creator,
 * licence and source page attached.
 */

import { useRef, useState } from 'react'
import { ExternalLink, Film, Image as ImageIcon, Search } from 'lucide-react'
import {
  searchStockMedia,
  type StockMedia,
  type StockMediaType,
  type StockProvider,
} from '../../lib/stockMedia'
import { cn } from '../../lib/utils'

interface StockSearchPanelProps {
  /** Called when the person chooses a result. Must actually create/open work. */
  onUse: (media: StockMedia) => Promise<void> | void
  className?: string
}

const PROVIDERS: Array<{ id: StockProvider; label: string }> = [
  { id: 'pexels', label: 'Pexels' },
  { id: 'pixabay', label: 'Pixabay' },
]

const TYPES: Array<{ id: StockMediaType; label: string; icon: typeof ImageIcon }> = [
  { id: 'photo', label: 'Photos', icon: ImageIcon },
  { id: 'video', label: 'Videos', icon: Film },
]

function formatDuration(seconds?: number): string {
  if (!seconds || seconds <= 0) return ''
  const total = Math.round(seconds)
  const mins = Math.floor(total / 60)
  const secs = total % 60
  return `${mins}:${String(secs).padStart(2, '0')}`
}

export default function StockSearchPanel({ onUse, className }: StockSearchPanelProps) {
  const [provider, setProvider] = useState<StockProvider>('pexels')
  const [type, setType] = useState<StockMediaType>('photo')
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<StockMedia[]>([])
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(false)
  const [loading, setLoading] = useState(false)
  const [usingId, setUsingId] = useState('')
  const [error, setError] = useState('')
  const [searched, setSearched] = useState(false)
  const requestRef = useRef(0)

  const resetResults = () => {
    requestRef.current += 1
    setResults([])
    setPage(1)
    setHasMore(false)
    setError('')
    setSearched(false)
    setLoading(false)
  }

  const runSearch = async (append = false) => {
    const term = query.trim()
    if (!term) {
      setError('Type what you need, for example “coffee”, “Nairobi” or “sunset”.')
      return
    }

    const requestId = ++requestRef.current
    const nextPage = append ? page + 1 : 1
    setLoading(true)
    setError('')
    try {
      const result = await searchStockMedia({ provider, query: term, type, page: nextPage })
      if (requestId !== requestRef.current) return
      setResults((prev) => {
        if (!append) return result.items
        const seen = new Set(prev.map((item) => `${item.provider}-${item.kind}-${item.id}`))
        return [
          ...prev,
          ...result.items.filter((item) => !seen.has(`${item.provider}-${item.kind}-${item.id}`)),
        ]
      })
      setPage(result.page)
      setHasMore(result.hasMore)
      setSearched(true)
      if (!result.items.length) {
        setError(
          `No ${type === 'video' ? 'videos' : 'photos'} found for “${term}”. Try another word.`,
        )
      }
    } catch (err) {
      if (requestId !== requestRef.current) return
      setError(err instanceof Error ? err.message : 'Could not search stock media.')
      setSearched(true)
    } finally {
      if (requestId === requestRef.current) setLoading(false)
    }
  }

  const useMedia = async (media: StockMedia) => {
    const key = `${media.provider}-${media.kind}-${media.id}`
    if (usingId) return
    setUsingId(key)
    setError('')
    try {
      await onUse(media)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not open that media in Studio.')
      setUsingId('')
    }
  }

  return (
    <section
      className={cn(
        'glass rounded-2xl border border-[var(--color-border)] p-5',
        className,
      )}
      aria-label="Stock media search"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
        <div className="min-w-0 lg:w-72">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--color-accent-2)]/15 text-[var(--color-accent-2)]">
              <ImageIcon className="h-4 w-4" />
            </span>
            <div>
              <h2 className="font-display text-base font-semibold">Stock media</h2>
              <p className="text-[10px] text-[var(--color-text-muted)]">
                Real licensed photos &amp; videos
              </p>
            </div>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-[var(--color-text-muted)]">
            Search Pexels or Pixabay. Pick a photo or video and it opens as a new,
            editable project in Pro Studio — creator and licence included.
          </p>
        </div>

        <div className="min-w-0 flex-1 space-y-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {PROVIDERS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setProvider(item.id)
                  resetResults()
                }}
                className={cn(
                  'rounded-full px-3 py-1 text-[11px] font-semibold transition',
                  provider === item.id
                    ? 'bg-[var(--color-accent-2)] text-black'
                    : 'bg-white/5 text-[var(--color-text-muted)] hover:text-[var(--color-text)]',
                )}
                aria-pressed={provider === item.id}
              >
                {item.label}
              </button>
            ))}
            <span className="mx-1 h-4 w-px bg-[var(--color-border)]" aria-hidden />
            {TYPES.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setType(item.id)
                    resetResults()
                  }}
                  className={cn(
                    'flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold transition',
                    type === item.id
                      ? 'bg-[var(--color-accent-2)] text-black'
                      : 'bg-white/5 text-[var(--color-text-muted)] hover:text-[var(--color-text)]',
                  )}
                  aria-pressed={type === item.id}
                >
                  <Icon className="h-3 w-3" />
                  {item.label}
                </button>
              )
            })}
          </div>

          <form
            className="flex gap-2"
            onSubmit={(event) => {
              event.preventDefault()
              void runSearch()
            }}
          >
            <div className="relative min-w-0 flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-text-muted)]" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={
                  type === 'video'
                    ? 'Search real videos — coffee, Nairobi, sunset…'
                    : 'Search real photos — coffee, Nairobi, sunset…'
                }
                aria-label="Search stock media"
                className="h-10 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-panel-2)] pl-9 pr-3 text-sm text-[var(--color-text)] outline-none placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-accent-3)]"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="h-10 shrink-0 rounded-xl bg-[var(--color-accent-2)] px-4 text-sm font-semibold text-black transition disabled:opacity-50"
            >
              {loading ? 'Searching…' : 'Search'}
            </button>
          </form>

          {error && (
            <p
              role="status"
              className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300"
            >
              {error}
            </p>
          )}

          {loading && results.length === 0 && (
            <p className="text-xs text-[var(--color-text-muted)]">
              Asking {provider === 'pexels' ? 'Pexels' : 'Pixabay'} for real {type === 'video' ? 'videos' : 'photos'}…
            </p>
          )}

          {results.length > 0 && (
            <>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
                {results.map((media) => {
                  const key = `${media.provider}-${media.kind}-${media.id}`
                  const busy = usingId === key
                  return (
                    <div
                      key={key}
                      className="group overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-panel-2)]"
                    >
                      <div className="relative h-32 bg-black">
                        {media.poster ? (
                          <img
                            src={media.poster}
                            alt={media.title}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        ) : media.kind === 'video' ? (
                          <video
                            src={media.src}
                            className="h-full w-full object-cover"
                            muted
                            playsInline
                            preload="metadata"
                          />
                        ) : (
                          <img
                            src={media.src}
                            alt={media.title}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        )}
                        <span className="absolute left-1.5 top-1.5 rounded bg-black/70 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wide text-white">
                          {media.provider}
                        </span>
                        {media.kind === 'video' && (
                          <span className="absolute bottom-1.5 right-1.5 flex items-center gap-1 rounded bg-black/70 px-1.5 py-0.5 text-[8px] font-semibold text-white">
                            <Film className="h-2.5 w-2.5" />
                            {formatDuration(media.duration) || 'Video'}
                          </span>
                        )}
                      </div>
                      <div className="space-y-1.5 p-2.5">
                        <p className="truncate text-[11px] font-medium" title={media.title}>
                          {media.title}
                        </p>
                        <p className="truncate text-[9px] text-[var(--color-text-muted)]" title={`${media.creator} · ${media.license}`}>
                          {media.creator} · {media.license}
                        </p>
                        <div className="flex items-center gap-1.5 pt-0.5">
                          <button
                            type="button"
                            onClick={() => void useMedia(media)}
                            disabled={Boolean(usingId)}
                            className="flex-1 rounded-lg bg-[var(--color-accent-2)]/15 px-2 py-1.5 text-[10px] font-semibold text-[var(--color-accent-2)] transition hover:bg-[var(--color-accent-2)]/25 disabled:opacity-50"
                          >
                            {busy ? 'Opening…' : 'Use in new project'}
                          </button>
                          <a
                            href={media.sourceUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="rounded-lg p-1.5 text-[var(--color-text-muted)] transition hover:bg-white/5 hover:text-[var(--color-text)]"
                            title="Open the original source and licence"
                            aria-label={`Open source for ${media.title}`}
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>

              {hasMore && (
                <button
                  type="button"
                  onClick={() => void runSearch(true)}
                  disabled={loading}
                  className="w-full rounded-xl border border-[var(--color-border)] py-2 text-xs text-[var(--color-accent-2)] transition hover:border-[var(--color-accent-3)] disabled:opacity-50"
                >
                  {loading ? 'Loading more…' : `Load more ${type === 'video' ? 'videos' : 'photos'}`}
                </button>
              )}
            </>
          )}

          {searched && !loading && results.length === 0 && !error && (
            <p className="text-xs text-[var(--color-text-muted)]">
              No results yet. Try a simpler word.
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
