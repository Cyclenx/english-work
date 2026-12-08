import { useEffect, useState } from 'react'
import { useI18n } from '../i18n'
import TrendChart from './TrendChart'

const SCENARIO_BASE = {
  normal: {
    moisture: 68.0,
    depth: 4.2,
    ph: 6.4,
    trend: [66, 67, 69, 68, 67, 69, 68],
  },
  dry: {
    moisture: 24.0,
    depth: 0.4,
    ph: 6.5,
    trend: [62, 54, 46, 39, 32, 27, 24],
  },
  acidic: {
    moisture: 64.0,
    depth: 3.9,
    ph: 4.6,
    trend: [65, 64, 66, 63, 65, 64, 64],
  },
}

export default function TelemetryConsole({ onOpenEnquiry }) {
  const { t } = useI18n()
  const [scenario, setScenario] = useState('normal')
  const [jitter, setJitter] = useState({ m: 0, d: 0, p: 0 })

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (mq.matches) return undefined

    const id = window.setInterval(() => {
      setJitter({
        m: Number(((Math.random() - 0.5) * 0.8).toFixed(1)),
        d: Number(((Math.random() - 0.5) * 0.2).toFixed(1)),
        p: Number(((Math.random() - 0.5) * 0.08).toFixed(2)),
      })
    }, 2400)

    return () => window.clearInterval(id)
  }, [])

  const tel = t.demo.telemetry
  const base = SCENARIO_BASE[scenario]
  const info = tel.data[scenario]
  const isAlert = info.status === 'alert'

  const moisture = Math.max(0, base.moisture + jitter.m).toFixed(1)
  const depth = Math.max(0, base.depth + jitter.d).toFixed(1)
  const ph = Math.max(0, base.ph + jitter.p).toFixed(1)

  return (
    <div className="bg-surface border border-white/10 rounded-sm p-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="space-y-1">
          <h3 className="font-display text-2xl font-semibold text-ink">
            {tel.heading}
          </h3>
          <span className="inline-block tabular-mono text-[11px] text-ink-subtle">
            {t.demo.simulatedBadge}
          </span>
        </div>

        <span
          className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-sm border tabular-mono text-xs ${
            isAlert
              ? 'border-amber-alert/40 bg-amber-alert/10 text-amber-alert'
              : 'border-emerald-accent/40 bg-emerald-accent/10 text-emerald-bright'
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              isAlert ? 'bg-amber-alert' : 'bg-emerald-accent'
            }`}
          />
          {isAlert ? tel.statusAlert : tel.statusOk}
        </span>
      </div>

      {/* Simulation Buttons */}
      <div role="group" aria-label={tel.heading} className="flex flex-wrap gap-2">
        {['normal', 'dry', 'acidic'].map((key) => {
          const active = scenario === key
          return (
            <button
              key={key}
              type="button"
              aria-pressed={active}
              onClick={() => setScenario(key)}
              className={`px-3.5 py-2 text-xs font-medium rounded-sm border transition-colors cursor-pointer ${
                active
                  ? key === 'normal'
                    ? 'bg-emerald-accent border-emerald-accent text-obsidian font-semibold'
                    : key === 'dry'
                      ? 'bg-amber-alert border-amber-alert text-obsidian font-semibold'
                      : 'bg-red-alert border-red-alert text-ink font-semibold'
                  : 'bg-obsidian border-white/10 text-ink-muted hover:text-ink'
              }`}
            >
              {tel.scenarios[key]}
            </button>
          )
        })}
      </div>

      {/* 3 Instrument Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 border border-white/10 divide-y sm:divide-y-0 sm:divide-x divide-white/10 bg-obsidian rounded-sm">
        <div className="p-4 space-y-1">
          <div className="text-xs text-ink-subtle">{tel.metrics.moisture}</div>
          <div
            className={`tabular-mono text-3xl font-medium ${
              scenario === 'dry' ? 'text-amber-alert' : 'text-ink'
            }`}
          >
            {moisture}%
          </div>
        </div>
        <div className="p-4 space-y-1">
          <div className="text-xs text-ink-subtle">{tel.metrics.depth}</div>
          <div
            className={`tabular-mono text-3xl font-medium ${
              scenario === 'dry' ? 'text-amber-alert' : 'text-ink'
            }`}
          >
            {depth} cm
          </div>
        </div>
        <div className="p-4 space-y-1">
          <div className="text-xs text-ink-subtle">{tel.metrics.ph}</div>
          <div
            className={`tabular-mono text-3xl font-medium ${
              scenario === 'acidic' ? 'text-red-alert' : 'text-ink'
            }`}
          >
            {ph} pH
          </div>
        </div>
      </div>

      {/* 7-Day Trend Chart */}
      <TrendChart
        title={tel.chartTitle}
        days={tel.chartDays}
        values={base.trend}
        isAlert={isAlert}
      />

      {/* Recommended Field Action & Optional Drone Crew Alert Trigger */}
      <div className="border-t border-white/10 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="tabular-mono text-[11px] uppercase tracking-wider text-ink-subtle">
            {tel.actionLabel}
          </div>
          <p className="text-sm text-ink leading-relaxed max-w-xl">
            {info.action}
          </p>
        </div>

        {isAlert && (
          <button
            type="button"
            onClick={() => onOpenEnquiry('drone', info.droneNote)}
            className="shrink-0 px-4 py-2.5 bg-ink text-obsidian text-xs font-semibold rounded-sm hover:bg-white transition-colors cursor-pointer"
          >
            {tel.droneCta}
          </button>
        )}
      </div>
    </div>
  )
}
