import { useI18n } from '../i18n'
import SceneVideo from './SceneVideo'
import TelemetryConsole from './TelemetryConsole'
import ModeDiagram from './ModeDiagram'

export default function Demo({ onOpenEnquiry }) {
  const { t } = useI18n()

  return (
    <section
      id="demonstration"
      className="bg-surface/40 border-b border-white/10 py-20 sm:py-24 scroll-mt-14"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-12">
        <div className="max-w-2xl space-y-2">
          <p className="tabular-mono text-xs uppercase tracking-[0.16em] text-emerald-bright">
            {t.demo.eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-ink">
            {t.demo.heading}
          </h2>
          <p className="text-base text-ink-muted leading-relaxed">
            {t.demo.subtitle}
          </p>
        </div>

        {/* Scene 05: Soil Insertion Video + Live Telemetry Console */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5">
            <SceneVideo
              src="/videos/scene-soil.mp4"
              label={t.demo.telemetry.heading}
              className="aspect-[4/3] lg:aspect-[4/5]"
              playLabel={t.videoControls.play}
              pauseLabel={t.videoControls.pause}
            />
          </div>
          <div className="lg:col-span-7">
            <TelemetryConsole onOpenEnquiry={onOpenEnquiry} />
          </div>
        </div>

        {/* Scene 06: 10 km LoRa Network Video + Mode Architecture Toggle */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 order-2 lg:order-1">
            <ModeDiagram />
          </div>
          <div className="lg:col-span-5 order-1 lg:order-2">
            <SceneVideo
              src="/videos/scene-network.mp4"
              label={t.demo.network.heading}
              className="aspect-[4/3]"
              playLabel={t.videoControls.play}
              pauseLabel={t.videoControls.pause}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
