import { useState } from 'react'
import { ArrowDownRight } from 'lucide-react'
import { useI18n } from '../i18n'
import SceneVideo from './SceneVideo'

export default function HighlightsStrip() {
  const { t } = useI18n()
  const [activeId, setActiveId] = useState(t.highlights.items[0].id)
  const activeItem =
    t.highlights.items.find((item) => item.id === activeId) ||
    t.highlights.items[0]

  return (
    <section
      id="highlights"
      className="bg-surface/40 border-b border-white/10 py-20 sm:py-24 scroll-mt-14"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-10">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-ink">
            {t.highlights.heading}
          </h2>
          <p className="text-base text-ink-muted leading-relaxed">
            {t.highlights.subtitle}
          </p>
        </div>

        {/* Interactive Highlights Preview Stage + 4 Trigger Strip */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Active Scene Video Preview (Scene 02 / 03 / 05 / 06) */}
          <div className="lg:col-span-7 flex flex-col gap-3">
            <SceneVideo
              key={activeItem.video}
              src={activeItem.video}
              label={activeItem.title}
              className="aspect-[16/10] w-full flex-1"
              playLabel={t.videoControls.play}
              pauseLabel={t.videoControls.pause}
            />
            <div className="flex flex-wrap items-center justify-between gap-3 px-1">
              <p className="text-sm text-ink-muted max-w-xl">
                {activeItem.summary}
              </p>
              <a
                href={activeItem.target}
                className="inline-flex items-center gap-1.5 tabular-mono text-xs text-emerald-bright hover:underline underline-offset-4"
              >
                <span>{t.highlights.jumpCta}</span>
                <ArrowDownRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Highlight Selector Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            {t.highlights.items.map((item, idx) => {
              const isActive = item.id === activeItem.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  aria-pressed={isActive}
                  className={`text-left p-5 rounded-sm border transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-surface-elevated border-emerald-accent/70'
                      : 'bg-surface border-white/10 hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="tabular-mono text-[11px] text-ink-subtle">
                      0{idx + 1}
                    </span>
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isActive ? 'bg-emerald-accent' : 'bg-white/20'
                      }`}
                    />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-ink leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-ink-muted mt-1 leading-relaxed">
                    {item.summary}
                  </p>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
