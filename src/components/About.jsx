import { useI18n } from '../i18n'

export default function About() {
  const { t } = useI18n()

  return (
    <section
      id="about"
      className="bg-obsidian border-b border-white/10 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-3">
            <p className="tabular-mono text-xs uppercase tracking-[0.16em] text-emerald-bright">
              {t.about.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink leading-tight">
              {t.about.heading}
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4 text-base text-ink-muted leading-relaxed max-w-2xl">
              {t.about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <dl className="border-t border-white/10 divide-y divide-white/10">
              {t.about.pillars.map((pillar) => (
                <div
                  key={pillar.label}
                  className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 text-sm"
                >
                  <dt className="sm:col-span-4 text-ink-subtle">
                    {pillar.label}
                  </dt>
                  <dd className="sm:col-span-8 text-ink font-medium">
                    {pillar.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
