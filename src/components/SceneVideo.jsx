import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { SITE_CONFIG } from '../config'

// Fallback poster crops derived from the real studio render so every section
// looks complete even before the .mp4 files are placed in public/videos/.
const FALLBACK_POSTERS = {
  '/videos/scene-hero.mp4': {
    code: 'SCENE 01 // STUDIO REVEAL',
    objectPosition: '50% 48%',
    scale: 1.05,
  },
  '/videos/scene-solar.mp4': {
    code: 'SCENE 02 // MONOCRYSTALLINE SOLAR',
    objectPosition: '45% 29%',
    scale: 2.15,
  },
  '/videos/scene-ip68.mp4': {
    code: 'SCENE 03 // IP68 WATER & MUD SEAL',
    objectPosition: '50% 78%',
    scale: 2.25,
  },
  '/videos/scene-teardown.mp4': {
    code: 'SCENE 04 // HARDWARE ARCHITECTURE',
    objectPosition: '46% 56%',
    scale: 1.45,
  },
  '/videos/scene-soil.mp4': {
    code: 'SCENE 05 // 3-PROBE SUBSURFACE SENSING',
    objectPosition: '49% 87%',
    scale: 2.35,
  },
  '/videos/scene-network.mp4': {
    code: 'SCENE 06 // 10 KM LORA TELEMETRY',
    objectPosition: '50% 16%',
    scale: 2.1,
  },
  '/videos/scene-drone.mp4': {
    code: 'SCENE 07 // AERIAL SCOUTING & CREW',
    objectPosition: '50% 42%',
    scale: 1.25,
  },
}

/**
 * Reusable Video Scene Stage:
 * - autoPlay, loop, muted, playsInline
 * - IntersectionObserver auto-play/pause on scroll
 * - Subtle scroll-linked scale/opacity reveal
 * - Play/pause control button
 * - Dark industrial fallback poster frame when .mp4 is not yet in public/videos/
 */
export default function SceneVideo({
  src,
  label,
  className = 'aspect-[16/9]',
  cropOverride = null,
  playLabel = 'Play video',
  pauseLabel = 'Pause video',
}) {
  const wrapperRef = useRef(null)
  const videoRef = useRef(null)
  const [inView, setInView] = useState(false)
  const [videoReady, setVideoReady] = useState(false)
  const [videoError, setVideoError] = useState(false)
  const [userPaused, setUserPaused] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)

  const poster = FALLBACK_POSTERS[src] || {
    code: 'CROPPULSE // SCENE',
    objectPosition: '50% 50%',
    scale: 1.0,
  }

  const activePos = cropOverride?.objectPosition || poster.objectPosition
  const activeScale = cropOverride?.scale || poster.scale

  // Observe viewport visibility for smooth reveal & auto-play/pause
  useEffect(() => {
    const el = wrapperRef.current
    if (!el) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        setInView(entry.isIntersecting)
      },
      { threshold: 0.2 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Sync playback state with visibility & user pause preference
  useEffect(() => {
    const video = videoRef.current
    if (!video || !videoReady || videoError) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (inView && !userPaused && !reduced) {
      video.play().catch(() => {})
    } else {
      video.pause()
    }
  }, [inView, userPaused, videoReady, videoError])

  const handleTogglePlay = () => {
    const video = videoRef.current
    if (!video || !videoReady || videoError) return
    if (video.paused) {
      setUserPaused(false)
      video.play().catch(() => {})
    } else {
      setUserPaused(true)
      video.pause()
    }
  }

  const { studioPhoto } = SITE_CONFIG.assets

  return (
    <div
      ref={wrapperRef}
      className={`relative overflow-hidden bg-surface border border-white/10 rounded-sm transition-all duration-700 ease-out ${
        inView ? 'opacity-100 scale-100' : 'opacity-80 scale-[0.985]'
      } ${className}`}
    >
      {/* Sleek dark industrial fallback poster frame (visible until video is ready or if mp4 is absent) */}
      <div
        className={`absolute inset-0 transition-opacity duration-500 ${
          videoReady && !videoError ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <div className="absolute inset-0 bg-[#0D0F12]" />
        <img
          src={studioPhoto.fallback}
          srcSet={studioPhoto.jpgSrcSet}
          sizes="(min-width: 1024px) 60vw, 100vw"
          alt={label || poster.code}
          loading="lazy"
          className="w-full h-full object-cover opacity-55 mix-blend-luminosity transition-transform duration-700 ease-out select-none"
          style={{
            objectPosition: activePos,
            transform: `scale(${activeScale})`,
            transformOrigin: activePos,
          }}
        />
        {/* Subtle dark vignette for legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 75% 75% at 50% 50%, rgba(9,10,12,0.12) 0%, rgba(9,10,12,0.82) 100%)',
          }}
        />
        {/* Subtle technical corner marks & scene label */}
        <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between tabular-mono text-[11px] tracking-wider text-ink-muted">
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-accent" />
            <span>{poster.code}</span>
          </span>
          {label && (
            <span className="hidden sm:inline text-ink-subtle">{label}</span>
          )}
        </div>
      </div>

      {/* Local MP4 Video Element */}
      {!videoError && (
        <video
          key={src}
          ref={videoRef}
          src={src}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-label={label || poster.code}
          onCanPlay={() => setVideoReady(true)}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onError={() => {
            setVideoError(true)
            setVideoReady(false)
          }}
          className={`relative z-10 w-full h-full object-cover transition-opacity duration-500 ${
            videoReady ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {/* Clean Play / Pause Control when video is loaded */}
      {videoReady && !videoError && (
        <button
          type="button"
          onClick={handleTogglePlay}
          aria-label={isPlaying ? pauseLabel : playLabel}
          className="absolute bottom-3.5 right-3.5 z-20 p-2 bg-obsidian/80 border border-white/15 rounded-sm text-ink hover:border-emerald-accent transition-colors cursor-pointer"
        >
          {isPlaying ? (
            <Pause className="w-4 h-4" />
          ) : (
            <Play className="w-4 h-4" />
          )}
        </button>
      )}
    </div>
  )
}
