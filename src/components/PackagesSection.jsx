import { Check } from 'lucide-react'
import { useI18n } from '../i18n'
import FarmCalculator from './FarmCalculator'

export default function PackagesSection({ onOpenEnquiry }) {
  const { t } = useI18n()
  const pkg = t.packages

  return (
    <section
      id="packages"
      className="bg-obsidian border-b border-white/10 py-20 sm:py-24 scroll-mt-14"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-12">
        <div className="max-w-2xl space-y-2">
          <p className="tabular-mono text-xs uppercase tracking-[0.16em] text-emerald-bright">
            {pkg.eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-ink">
            {pkg.heading}
          </h2>
          <p className="text-base text-ink-muted leading-relaxed">
            {pkg.subtitle}
          </p>
        </div>

        {/* 3 Package Cards: Lite RM169 / Pro Pack RM199 Best Value / Industry Custom Quote */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {pkg.tiers.map((tier) => (
            <div
              key={tier.id}
              className={`rounded-sm border p-7 flex flex-col justify-between space-y-8 ${
                tier.bestValue
                  ? 'bg-surface-elevated border-emerald-accent/65'
                  : 'bg-surface border-white/10'
              }`}
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-2xl font-semibold text-ink">
                    {tier.name}
                  </h3>
                  {tier.bestValue && (
                    <span className="tabular-mono text-[11px] font-medium px-2 py-0.5 bg-emerald-accent/15 border border-emerald-accent/40 text-emerald-bright rounded-sm">
                      {pkg.bestValue}
                    </span>
                  )}
                </div>

                <div className="flex items-baseline gap-2">
                  <span className="tabular-mono text-3xl sm:text-4xl font-medium text-ink">
                    {tier.price}
                  </span>
                  <span className="text-xs text-ink-subtle">{tier.unit}</span>
                </div>

                <p className="text-sm text-ink-muted leading-relaxed">
                  {tier.desc}
                </p>

                <ul className="border-t border-white/10 pt-5 space-y-2.5 text-sm text-ink">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-emerald-accent shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onOpenEnquiry(tier.id, tier.note)}
                className={`w-full py-3 px-4 text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors cursor-pointer ${
                  tier.bestValue
                    ? 'bg-emerald-accent text-obsidian hover:bg-emerald-bright'
                    : 'border border-white/20 bg-obsidian text-ink hover:bg-ink hover:text-obsidian'
                }`}
              >
                {tier.cta}
              </button>
            </div>
          ))}
        </div>

        {/* Interactive Industry Farm Calculator */}
        <FarmCalculator onOpenEnquiry={onOpenEnquiry} />
      </div>
    </section>
  )
}
