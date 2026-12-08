import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

export default function Lightbox({
  item,
  title,
  caption,
  alt,
  closeLabel,
  onClose,
}) {
  const containerRef = useRef(null)
  const previousFocusRef = useRef(null)

  useEffect(() => {
    if (!item) return undefined
    previousFocusRef.current = document.activeElement
    const closeBtn = containerRef.current?.querySelector('button')
    closeBtn?.focus()

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      }
      if (e.key === 'Tab') {
        e.preventDefault()
        closeBtn?.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
      if (previousFocusRef.current instanceof HTMLElement) {
        previousFocusRef.current.focus()
      }
    }
  }, [item, onClose])

  if (!item) return null

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 bg-obsidian/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="w-full max-w-3xl bg-surface border border-white/15 rounded-sm overflow-hidden">
        <div className="px-5 py-3.5 border-b border-white/10 flex items-center justify-between gap-4">
          <h3 className="font-display text-lg font-semibold text-ink">
            {title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="p-1.5 text-ink-muted hover:text-ink cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="bg-[#CFCFCF] overflow-hidden flex items-center justify-center max-h-[68vh]">
          <div className="w-full max-h-[68vh] aspect-[4/3] overflow-hidden relative flex items-center justify-center">
            <img
              src={item.src}
              alt={alt}
              className="w-full h-full object-contain"
              style={
                item.crop
                  ? {
                      objectFit: 'cover',
                      objectPosition: item.crop.objectPosition,
                      transform: `scale(${Math.min(item.crop.scale, 1.8)})`,
                      transformOrigin: item.crop.origin,
                    }
                  : undefined
              }
            />
          </div>
        </div>

        <p className="px-5 py-4 text-sm text-ink-muted border-t border-white/10">
          {caption}
        </p>
      </div>
    </div>
  )
}
