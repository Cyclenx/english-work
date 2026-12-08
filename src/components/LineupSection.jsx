import { useState } from 'react'
import { useI18n } from '../i18n'
import SceneVideo from './SceneVideo'

export default function LineupSection() {
  const { t } = useI18n()
  const [angleId, setAngleId] = useState('teardown')
  const [tierId, setTierId] = useState('pro')

  const activeAngle =
    t.lineup.angles.find((a) => a.id === angleId) || t.lineup.angles[0]
  const activeTier =
    t.lineup.tiers.find((tier) => tier.id === tierId) || t.lineup.tiers[0]

  return (
    <section
      id="lineup"
      className="bg-obsidian border-b border-white/10 py-20 sm:py-24 scroll-mt-14"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-14">
        {/* Header */}
        <div className="max-w-2xl space-y-2">
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-ink">
            {t.lineup.heading}
          </h2>
          <p className="text-base text-ink-muted leading-relaxed">
            {t.lineup.subtitle}
          </p>
        </div>

        {/* Interactive Angle Preset & Tier Stage (Scene 04) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Video Stage synced to Angle Preset */}
          <div className="lg:col-span-7 space-y-3">
            <SceneVideo
              key={activeAngle.video + activeAngle.id}
              src={activeAngle.video}
              label={`${activeTier.label} — ${activeAngle.label}`}
              cropOverride={activeAngle.crop}
              className="aspect-[16/10]"
              playLabel={t.videoControls.play}
              pauseLabel={t.videoControls.pause}
            />
            <p className="text-sm text-ink-muted">{activeAngle.caption}</p>
          </div>

          {/* Right Controls: Angle Presets + Lineup Tier Switcher */}
          <div className="lg:col-span-5 space-y-6">
            {/* View / Angle Preset Selector */}
            <div className="p-5 bg-surface border border-white/10 rounded-sm space-y-3">
              <div className="tabular-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                {t.lineup.angleLabel}
              </div>
              <div className="grid grid-cols-2 gap-2">
                {t.lineup.angles.map((angle) => {
                  const active = angle.id === angleId
                  return (
                    <button
                      key={angle.id}
                      type="button"
                      onClick={() => setAngleId(angle.id)}
                      aria-pressed={active}
                      className={`py-2.5 px-3 text-xs font-medium rounded-sm border transition-colors cursor-pointer ${
                        active
                          ? 'bg-emerald-accent/15 border-emerald-accent text-emerald-bright'
                          : 'bg-obsidian border-white/10 text-ink-muted hover:text-ink'
                      }`}
                    >
                      {angle.label}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Lineup Tier Switcher */}
            <div className="p-5 bg-surface border border-white/10 rounded-sm space-y-4">
              <div className="tabular-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                {t.lineup.tierLabel}
              </div>
              <div className="grid grid-cols-3 border border-white/10 rounded-sm overflow-hidden text-xs">
                {t.lineup.tiers.map((tier) => {
                  const active = tier.id === tierId
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setTierId(tier.id)}
                      aria-pressed={active}
                      className={`py-2.5 px-2 font-medium border-r last:border-r-0 border-white/10 transition-colors cursor-pointer ${
                        active
                          ? 'bg-ink text-obsidian font-semibold'
                          : 'bg-obsidian text-ink-muted hover:text-ink'
                      }`}
                    >
                      {tier.label}
                    </button>
                  )
                })}
              </div>

              <div className="pt-2 space-y-3 border-t border-white/10">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display text-xl font-semibold text-ink">
                    {activeTier.units}
                  </span>
                  <span className="tabular-mono text-lg font-medium text-emerald-bright">
                    {activeTier.price}
                  </span>
                </div>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {activeTier.desc}
                </p>
                <div className="tabular-mono text-xs text-ink pt-1">
                  {activeTier.coverage} · {activeTier.sync}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Coverage & Range Comparison Block (Samsung size/thickness comparison cadence) */}
        <div className="border-t border-white/10 pt-10 space-y-6">
          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
            {t.lineup.comparisonTitle}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {t.lineup.comparisonCols.map((col) => (
              <div
                key={col.tier}
                className={`p-6 rounded-sm border space-y-4 ${
                  col.highlight
                    ? 'bg-surface-elevated border-emerald-accent/60'
                    : 'bg-surface border-white/10'
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h4 className="font-display text-xl font-semibold text-ink">
                    {col.tier}
                  </h4>
                  <span className="tabular-mono text-sm text-emerald-bright">
                    {col.price}
                  </span>
                </div>

                <div className="tabular-mono text-2xl font-medium text-ink">
                  {col.metric}
                </div>

                {/* Proportional coverage scale bar */}
                <div className="h-1.5 w-full bg-white/10 rounded-xs overflow-hidden">
                  <div
                    className="h-full bg-emerald-accent"
                    style={{ width: col.barWidth }}
                  />
                </div>

                <p className="text-xs text-ink-muted">{col.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
