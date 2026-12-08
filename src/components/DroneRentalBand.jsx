import { useI18n } from '../i18n'
import SceneVideo from './SceneVideo'

export default function DroneRentalBand({ onOpenEnquiry }) {
  const { t } = useI18n()
  const { drone } = t

  return (
    <section
      id="drone-service"
      className="bg-surface border-b border-white/10 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Scene 07 Video Stage */}
          <div className="lg:col-span-6">
            <SceneVideo
              src="/videos/scene-drone.mp4"
              label={drone.heading}
              className="aspect-[16/10]"
              playLabel={t.videoControls.play}
              pauseLabel={t.videoControls.pause}
            />
          </div>

          {/* Separate Service Info */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-block tabular-mono text-[11px] uppercase tracking-wider px-2.5 py-1 border border-amber-alert/40 bg-amber-alert/10 text-amber-alert rounded-sm">
              {drone.badge}
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink leading-tight">
              {drone.heading}
            </h2>

            <p className="text-base font-semibold text-ink">
              {drone.statement}
            </p>

            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              {drone.body}
            </p>

            <dl className="border-t border-white/10 divide-y divide-white/10 text-sm">
              {drone.points.map((pt) => (
                <div
                  key={pt.label}
                  className="py-2.5 grid grid-cols-1 sm:grid-cols-12 gap-1"
                >
                  <dt className="sm:col-span-4 text-ink-subtle">{pt.label}</dt>
                  <dd className="sm:col-span-8 text-ink">{pt.value}</dd>
                </div>
              ))}
            </dl>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onOpenEnquiry('drone', drone.note)}
                className="px-6 py-3 bg-ink text-obsidian text-xs font-semibold uppercase tracking-wider rounded-sm hover:bg-white transition-colors cursor-pointer"
              >
                {drone.cta}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
