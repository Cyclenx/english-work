import { useState } from 'react'
import { useI18n } from '../i18n'

export default function ModeDiagram() {
  const { t } = useI18n()
  const [mode, setMode] = useState('standard')
  const net = t.demo.network
  const lbl = net.svgLabels

  return (
    <div className="bg-surface border border-white/10 rounded-sm p-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
        <h3 className="font-display text-2xl font-semibold text-ink">
          {net.heading}
        </h3>

        <div
          role="tablist"
          aria-label={net.heading}
          className="inline-flex border border-white/10 rounded-sm overflow-hidden text-xs"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'standard'}
            onClick={() => setMode('standard')}
            className={`px-3.5 py-2 cursor-pointer transition-colors ${
              mode === 'standard'
                ? 'bg-emerald-accent text-obsidian font-semibold'
                : 'bg-obsidian text-ink-muted hover:text-ink'
            }`}
          >
            {net.standardTab}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'industry'}
            onClick={() => setMode('industry')}
            className={`px-3.5 py-2 border-l border-white/10 cursor-pointer transition-colors ${
              mode === 'industry'
                ? 'bg-emerald-accent text-obsidian font-semibold'
                : 'bg-obsidian text-ink-muted hover:text-ink'
            }`}
          >
            {net.industryTab}
          </button>
        </div>
      </div>

      <p className="text-sm text-ink-muted leading-relaxed max-w-2xl">
        {mode === 'standard' ? net.standardDesc : net.industryDesc}
      </p>

      <div className="bg-obsidian border border-white/10 rounded-sm p-5">
        {mode === 'standard' ? (
          <svg
            viewBox="0 0 640 160"
            className="w-full h-auto"
            role="img"
            aria-label={`${lbl.phone} — ${lbl.directSync} — ${lbl.stake}`}
          >
            <rect
              x="44"
              y="38"
              width="160"
              height="74"
              rx="2"
              fill="#111316"
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="1.25"
            />
            <text
              x="124"
              y="80"
              textAnchor="middle"
              fill="#F4F5F7"
              fontSize="13"
              fontFamily="IBM Plex Sans, sans-serif"
              fontWeight="500"
            >
              {lbl.phone}
            </text>

            <line
              x1="214"
              y1="75"
              x2="426"
              y2="75"
              stroke="#10B981"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <polygon points="214,75 224,70 224,80" fill="#10B981" />
            <polygon points="426,75 416,70 416,80" fill="#10B981" />
            <text
              x="320"
              y="62"
              textAnchor="middle"
              fill="#34D399"
              fontSize="11"
              fontFamily="IBM Plex Mono, monospace"
            >
              {lbl.directSync}
            </text>

            <rect
              x="436"
              y="38"
              width="160"
              height="74"
              rx="2"
              fill="#111316"
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="1.25"
            />
            <text
              x="516"
              y="80"
              textAnchor="middle"
              fill="#F4F5F7"
              fontSize="13"
              fontFamily="IBM Plex Sans, sans-serif"
              fontWeight="500"
            >
              {lbl.stake}
            </text>
          </svg>
        ) : (
          <svg
            viewBox="0 0 640 190"
            className="w-full h-auto"
            role="img"
            aria-label={`${lbl.loraGrid} — ${lbl.repeater} — ${lbl.hub} (${lbl.range})`}
          >
            <rect
              x="24"
              y="32"
              width="156"
              height="72"
              rx="2"
              fill="#111316"
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="1.25"
            />
            <text
              x="102"
              y="73"
              textAnchor="middle"
              fill="#F4F5F7"
              fontSize="13"
              fontFamily="IBM Plex Sans, sans-serif"
              fontWeight="500"
            >
              {lbl.loraGrid}
            </text>

            <line
              x1="186"
              y1="68"
              x2="236"
              y2="68"
              stroke="#10B981"
              strokeWidth="1.5"
            />
            <polygon points="236,68 226,63 226,73" fill="#10B981" />

            <rect
              x="242"
              y="32"
              width="156"
              height="72"
              rx="2"
              fill="#111316"
              stroke="#10B981"
              strokeWidth="1.5"
            />
            <text
              x="320"
              y="73"
              textAnchor="middle"
              fill="#34D399"
              fontSize="13"
              fontFamily="IBM Plex Sans, sans-serif"
              fontWeight="500"
            >
              {lbl.repeater}
            </text>

            <line
              x1="404"
              y1="68"
              x2="454"
              y2="68"
              stroke="#10B981"
              strokeWidth="1.5"
            />
            <polygon points="454,68 444,63 444,73" fill="#10B981" />

            <rect
              x="460"
              y="32"
              width="156"
              height="72"
              rx="2"
              fill="#111316"
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="1.25"
            />
            <text
              x="538"
              y="73"
              textAnchor="middle"
              fill="#F4F5F7"
              fontSize="13"
              fontFamily="IBM Plex Sans, sans-serif"
              fontWeight="500"
            >
              {lbl.hub}
            </text>

            {/* 10 km Range Dimension Line */}
            <line
              x1="102"
              y1="142"
              x2="538"
              y2="142"
              stroke="#6B7280"
              strokeWidth="1"
            />
            <line
              x1="102"
              y1="134"
              x2="102"
              y2="150"
              stroke="#6B7280"
              strokeWidth="1"
            />
            <line
              x1="538"
              y1="134"
              x2="538"
              y2="150"
              stroke="#6B7280"
              strokeWidth="1"
            />
            <rect x="266" y="130" width="108" height="24" fill="#090A0C" />
            <text
              x="320"
              y="146"
              textAnchor="middle"
              fill="#F4F5F7"
              fontSize="11"
              fontFamily="IBM Plex Mono, monospace"
            >
              {lbl.range}
            </text>
          </svg>
        )}
      </div>
    </div>
  )
}
