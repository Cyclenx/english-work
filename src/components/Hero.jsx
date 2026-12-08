import { useI18n } from '../i18n'
import SceneVideo from './SceneVideo'

export default function Hero() {
  const { t } = useI18n()

  return (
    <section
      id="home"
      className="relative bg-obsidian border-b border-white/10 pt-12 sm:pt-16 pb-16 sm:pb-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-10">
        {/* Top Flagship Hero Copy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-4">
            <p className="tabular-mono text-xs tracking-[0.16em] uppercase text-emerald-bright">
              {t.hero.welcome}
            </p>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[1.02] text-ink">
              {t.hero.heading}
            </h1>
            <p className="text-lg sm:text-xl text-ink-muted max-w-2xl leading-relaxed">
              {t.hero.tagline}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
            <a
              href="#lineup"
              className="px-6 py-3 bg-emerald-accent text-obsidian text-sm font-semibold rounded-sm hover:bg-emerald-bright transition-colors"
            >
              {t.hero.exploreCta}
            </a>
            <a
              href="#packages"
              className="px-6 py-3 border border-white/20 bg-surface text-ink text-sm font-medium rounded-sm hover:border-white/40 transition-colors"
            >
              {t.hero.packagesCta}
            </a>
          </div>
        </div>

        {/* Full-Bleed Dark Video Stage — Scene 01 */}
        <SceneVideo
          src="/videos/scene-hero.mp4"
          label={t.hero.videoLabel}
          className="aspect-[16/9] sm:aspect-[21/9]"
          playLabel={t.videoControls.play}
          pauseLabel={t.videoControls.pause}
        />

        {/* 4-Column Quick Spec Strip */}
        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-white/10 divide-y sm:divide-y-0 sm:divide-x divide-white/10 bg-surface rounded-sm">
          {t.hero.quickSpecs.map((spec) => (
            <div key={spec.label} className="p-4 sm:p-5 space-y-1">
              <dt className="text-xs text-ink-subtle">{spec.label}</dt>
              <dd className="tabular-mono text-sm text-ink">{spec.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
