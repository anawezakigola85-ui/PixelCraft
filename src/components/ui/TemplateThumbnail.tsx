/**
 * Photo-first template thumbnail.
 *
 * CapCut and TikTok show a real clip/poster for every template instead of a
 * miniature wireframe. This component does the same: the licensed photo or
 * video poster fills the card, a large topic icon identifies the template, and
 * the name, style and aspect ratio stay readable at gallery size.
 *
 * Hovering also previews the template's real, licensed soundtrack. The track
 * name stays on the artwork, so it is obvious that the template opens with
 * music in Studio and in the exported video.
 */

import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { Music2 } from 'lucide-react'
import type { Template } from '../../lib/types'
import { resolveTemplateMusic } from '../../data/templateMusic'
import { templateVisual } from '../../lib/templateVisual'
import { useTemplateSound } from '../../store/templateSound'
import { cn } from '../../lib/utils'

interface Props {
  template: Template
  className?: string
  /** Draw the name and style on top of the artwork (default true). */
  showTitle?: boolean
  showCategory?: boolean
  /** Smaller badge for narrow rails such as the Studio asset drawer. */
  compact?: boolean
}

const BORDER_RADIUS: Record<string, string> = {
  rounded: '16px',
  circle: '999px',
  squircle: '6px',
  diamond: '12px',
}

export default function TemplateThumbnail({
  template,
  className,
  showTitle = true,
  showCategory = true,
  compact = false,
}: Props) {
  const media = template.media
  const music = template.music || resolveTemplateMusic(template)
  const visual = templateVisual(template)
  const soundEnabled = useTemplateSound((state) => state.enabled)
  const [failed, setFailed] = useState(false)
  const [videoFailed, setVideoFailed] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [audioPlaying, setAudioPlaying] = useState(false)
  const [audioBlocked, setAudioBlocked] = useState(false)
  const hoverTimer = useRef<number | null>(null)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const poster = media ? (media.kind === 'video' ? media.poster || '' : media.src) : ''
  const isVideo = media?.kind === 'video' && !!media.src
  const showVideo = hovering && isVideo && !videoFailed

  useEffect(() => setFailed(false), [poster])
  useEffect(() => setVideoFailed(false), [media?.src])

  useEffect(() => () => {
    if (hoverTimer.current !== null) window.clearTimeout(hoverTimer.current)
    audioRef.current?.pause()
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video || !showVideo) return
    void video.play().catch(() => {
      /* Poster stays visible if the browser blocks autoplay. */
    })
  }, [showVideo])

  // Preview the licensed soundtrack after the pointer rests on the card. A
  // rejected play() (browser autoplay policy) simply keeps the card silent —
  // the speaker control in the page header can be tapped to allow sound.
  useEffect(() => {
    if (!hovering || !soundEnabled) {
      const audio = audioRef.current
      if (audio) {
        audio.pause()
        audio.currentTime = 0
      }
      setAudioPlaying(false)
      return
    }
    const audio = audioRef.current
    if (!audio) return
    audio.volume = 0.42
    void audio.play()
      .then(() => {
        setAudioPlaying(true)
        setAudioBlocked(false)
      })
      .catch(() => {
        setAudioPlaying(false)
        setAudioBlocked(true)
      })
  }, [hovering, soundEnabled, music.src])

  // Load the clip only after the pointer has rested on the card, then play it
  // muted and looping. Moving away removes the <video> and <audio> so large
  // galleries do not keep dozens of decoders alive.
  const startPreview = () => {
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    if (hoverTimer.current !== null) window.clearTimeout(hoverTimer.current)
    hoverTimer.current = window.setTimeout(() => {
      hoverTimer.current = null
      setHovering(true)
    }, 180)
  }

  const stopPreview = () => {
    if (hoverTimer.current !== null) {
      window.clearTimeout(hoverTimer.current)
      hoverTimer.current = null
    }
    setHovering(false)
    setAudioPlaying(false)
  }

  const diamond = visual.shape === 'diamond'
  const badgeStyle: CSSProperties = {
    background: `linear-gradient(135deg, ${visual.accent}, ${visual.secondary})`,
    border: '1.5px solid rgba(255,255,255,0.55)',
    borderRadius: BORDER_RADIUS[visual.shape],
    boxShadow: `0 8px 22px ${visual.accent}66`,
    transform: diamond ? 'rotate(45deg)' : `rotate(${visual.rotation}deg)`,
  }

  return (
    <div
      className={cn('relative isolate overflow-hidden bg-[#0B0B12]', className)}
      onMouseEnter={startPreview}
      onMouseLeave={stopPreview}
    >
      {/* Palette base keeps the card colourful even if a remote image fails. */}
      <div
        className="absolute inset-0"
        style={{ backgroundImage: `linear-gradient(140deg, ${visual.accent}, ${visual.secondary})` }}
      />

      {poster && !failed && (
        <img
          src={poster}
          alt={media?.title ? `${media.title} — ${template.name}` : template.name}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
          onError={() => setFailed(true)}
        />
      )}

      {showVideo && media && (
        <video
          ref={videoRef}
          key={media.src}
          src={media.src}
          poster={media.poster}
          className="absolute inset-0 h-full w-full object-cover"
          muted
          loop
          playsInline
          autoPlay
          preload="auto"
          aria-hidden="true"
          onError={() => setVideoFailed(true)}
        />
      )}

      {hovering && soundEnabled && (
        <audio
          ref={audioRef}
          key={music.src}
          src={music.src}
          loop
          preload="auto"
          onError={() => setAudioBlocked(true)}
        />
      )}

      {/* Readability gradient + palette tint. */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/15 to-black/30" />
      <div
        className="pointer-events-none absolute inset-0 opacity-70 mix-blend-soft-light"
        style={{ background: `radial-gradient(circle at 16% 12%, ${visual.accent}88, transparent 58%)` }}
      />

      {/* Unique, topic-matched icon badge. */}
      <span
        className={cn(
          'absolute left-2.5 top-2.5 flex items-center justify-center',
          compact ? 'h-7 w-7 text-sm' : 'h-12 w-12 text-2xl',
        )}
        style={badgeStyle}
        aria-hidden="true"
      >
        <span
          style={{ transform: diamond ? 'rotate(-45deg)' : 'rotate(0deg)', filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.55))' }}
        >
          {visual.icon}
        </span>
      </span>

      {showCategory && !compact && (
        <span className="absolute right-2.5 top-2.5 rounded-full border border-white/20 bg-black/55 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-white/90 backdrop-blur">
          {template.category}
        </span>
      )}

      {!compact && !showTitle && (
        <div className="absolute bottom-2 left-2 flex max-w-[calc(100%-5rem)] flex-col items-start gap-1">
          {isVideo && !showVideo && (
            <span className="flex items-center gap-1 rounded-full border border-white/20 bg-black/60 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wide text-white/85 backdrop-blur">
              <span aria-hidden="true">▶</span> Play
            </span>
          )}
          <span
            className="flex min-w-0 items-center gap-1 rounded-full border border-white/20 bg-black/60 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wide text-white/85 backdrop-blur"
            title={`Music: ${music.title} — ${music.creator} (${music.license})`}
          >
            <Music2 className="h-2.5 w-2.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{music.title}</span>
            {hovering && audioPlaying && <span className="animate-pulse" aria-hidden="true">♪</span>}
            {hovering && audioBlocked && <span aria-hidden="true">🔇</span>}
          </span>
        </div>
      )}

      {showTitle ? (
        <div className="absolute inset-x-0 bottom-0 p-2.5">
          <p className="line-clamp-2 text-[13px] font-semibold leading-snug text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.85)]">
            {template.name}
          </p>
          <p className="mt-0.5 truncate text-[9px] font-semibold uppercase tracking-wide text-white/75">
            {visual.label} · {template.aspectRatio}
          </p>
          <p className="mt-0.5 flex items-center gap-1 truncate text-[9px] font-semibold uppercase tracking-wide text-white/65">
            <Music2 className="h-2.5 w-2.5 shrink-0" aria-hidden="true" /> {music.title}
          </p>
        </div>
      ) : compact ? null : (
        <span className="absolute bottom-2 right-2 max-w-[4.5rem] truncate rounded-full border border-white/15 bg-black/55 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wide text-white/85 backdrop-blur">
          {visual.shortLabel}
        </span>
      )}
    </div>
  )
}
