/**
 * CapCut-style update prompt.
 *
 * - `version.json` is emitted by the build. If its id differs from the bundle
 *   currently running, a new app version is ready and a reload applies it.
 * - The backend catalogue version is polled separately. New templates can be
 *   loaded in place without reloading the whole app.
 */

import { useEffect, useState } from 'react'
import { RefreshCw, Sparkles, X } from 'lucide-react'
import { useCatalog } from '../../store/catalogStore'

const CHECK_INTERVAL = 5 * 60 * 1000

export default function UpdateBanner() {
  const updateAvailable = useCatalog((state) => state.updateAvailable)
  const latestVersion = useCatalog((state) => state.latestVersion)
  const load = useCatalog((state) => state.load)
  const checkForUpdate = useCatalog((state) => state.checkForUpdate)
  const dismissUpdate = useCatalog((state) => state.dismissUpdate)
  const [appUpdate, setAppUpdate] = useState(false)
  const [appVersion, setAppVersion] = useState('')
  const [hidden, setHidden] = useState(false)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    let active = true

    const checkAppVersion = async () => {
      try {
        const response = await fetch('/version.json', { cache: 'no-store' })
        if (!response.ok) return
        const data = (await response.json()) as { version?: string }
        const next = String(data.version || '')
        if (active && next && next !== __BUILD_ID__) {
          setAppVersion(next)
          setAppUpdate(true)
        }
      } catch {
        // Offline, or running a dev server that has no version.json.
      }
    }

    const check = () => {
      void checkAppVersion()
      void checkForUpdate()
    }

    check()
    const timer = setInterval(check, CHECK_INTERVAL)
    const onVisible = () => {
      if (document.visibilityState === 'visible') check()
    }
    document.addEventListener('visibilitychange', onVisible)

    return () => {
      active = false
      clearInterval(timer)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [checkForUpdate])

  useEffect(() => {
    if (updateAvailable) setHidden(false)
  }, [updateAvailable])

  if (hidden || (!appUpdate && !updateAvailable)) return null

  const apply = async () => {
    if (appUpdate) {
      window.location.reload()
      return
    }
    setBusy(true)
    try {
      await load(true)
      setHidden(true)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 left-1/2 z-[80] w-[min(92vw,30rem)] -translate-x-1/2 rounded-2xl border border-[var(--color-border)] bg-[var(--color-panel)] p-4 shadow-2xl"
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--color-accent-2)]/15 text-[var(--color-accent-2)]">
          {appUpdate ? <RefreshCw className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-[var(--color-text)]">
            {appUpdate ? 'New PixelCraft version is ready' : 'New templates are ready'}
          </p>
          <p className="mt-1 text-xs text-[var(--color-text-muted)]">
            {appUpdate
              ? 'Reload once to get the latest editor and fixes. Your projects stay saved on this device.'
              : `Template catalogue ${latestVersion || ''} has new designs. Load them without leaving this page.`}
          </p>
          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => void apply()}
              disabled={busy}
              className="rounded-lg bg-[var(--color-accent-2)] px-3 py-1.5 text-xs font-semibold text-black disabled:opacity-50"
            >
              {busy ? 'Loading…' : appUpdate ? 'Reload now' : 'Load new templates'}
            </button>
            <button
              type="button"
              onClick={() => {
                setHidden(true)
                setAppUpdate(false)
                dismissUpdate()
              }}
              className="rounded-lg px-3 py-1.5 text-xs text-[var(--color-text-muted)] hover:bg-white/5 hover:text-[var(--color-text)]"
            >
              Later
            </button>
          </div>
          {appVersion && appUpdate && (
            <p className="mt-2 text-[10px] text-[var(--color-text-muted)]">Build {appVersion}</p>
          )}
        </div>
        <button
          type="button"
          aria-label="Dismiss update"
          onClick={() => {
            setHidden(true)
            setAppUpdate(false)
            dismissUpdate()
          }}
          className="rounded-lg p-1 text-[var(--color-text-muted)] hover:bg-white/5 hover:text-[var(--color-text)]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
