import { ShieldCheck, Sun, BatteryCharging } from 'lucide-react'
import { useI18n } from '../i18n'
import SceneVideo from './SceneVideo'

export default function DurabilitySection() {
  const { t } = useI18n()
  const { durability } = t

  return (
    <section
      id="durability"
      className="bg-surface/40 border-b border-white/10 py-20 sm:py-24 scroll-mt-14"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-12">
        <div className="max-w-2xl space-y-2">
          <p className="tabular-mono text-xs uppercase tracking-[0.16em] text-emerald-bright">
            {durability.eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-ink">
            {durability.heading}
          </h2>
          <p className="text-base text-ink-muted leading-relaxed">
            {durability.subtitle}
          </p>
        </div>

        {/* 2 Video Showcase Blocks: IP68 Water & Mud + Monocrystalline Solar */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {durability.blocks.map((block) => (
            <div
              key={block.id}
              className="bg-surface border border-white/10 rounded-sm overflow-hidden flex flex-col"
            >
              <SceneVideo
                src={block.video}
                label={block.title}
                className="aspect-[16/10] border-0 border-b border-white/10 rounded-none"
                playLabel={t.videoControls.play}
                pauseLabel={t.videoControls.pause}
              />
              <div className="p-6 space-y-2.5 flex-1">
                <div className="flex items-center gap-2 tabular-mono text-[11px] text-emerald-bright">
                  {block.id === 'ip68' ? (
                    <ShieldCheck className="w-3.5 h-3.5" />
                  ) : (
                    <Sun className="w-3.5 h-3.5" />
                  )}
                  <span>{block.tag}</span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-ink">
                  {block.title}
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {block.body}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Zero-Waste Minimalist Architecture (NO RGB lights, NO wind sensor) */}
        <div className="bg-obsidian border border-white/10 rounded-sm p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-5">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 tabular-mono text-xs text-emerald-bright">
                <BatteryCharging className="w-4 h-4" />
                <span>ZERO-WASTE HARDWARE DISCIPLINE</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
                {durability.zeroWaste.title}
              </h3>
            </div>
            <p className="text-sm text-ink-muted max-w-md">
              {durability.zeroWaste.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/10">
            {durability.zeroWaste.items.map((item) => (
              <div
                key={item.title}
                className="py-5 md:py-2 md:first:pr-8 md:last:pl-8 space-y-2"
              >
                <h4 className="font-display text-xl font-semibold text-ink">
                  {item.title}
                </h4>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
