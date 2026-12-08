import { useState } from 'react'
import { useI18n } from '../i18n'

// Sizing heuristics for CropPulse Industry commercial LoRa deployments
const HECTARES_PER_STAKE = 2
const HECTARES_PER_HUB = 250
const REPEATER_THRESHOLD_KM = 2
const ACRES_TO_HECTARES = 0.404686

export default function FarmCalculator({ onOpenEnquiry }) {
  const { t } = useI18n()
  const [unit, setUnit] = useState('ha')
  const [area, setArea] = useState(20)
  const [distanceKm, setDistanceKm] = useState(6)

  const calc = t.packages.calculator
  const areaInHa = unit === 'ha' ? area : area * ACRES_TO_HECTARES

  const stakes = Math.max(1, Math.ceil(areaInHa / HECTARES_PER_STAKE))
  const hubs = Math.max(1, Math.ceil(areaInHa / HECTARES_PER_HUB))
  const repeaters = distanceKm > REPEATER_THRESHOLD_KM ? hubs : 0
  const unitLabel = unit === 'ha' ? calc.unitHa : calc.unitAcre

  const handleQuote = () => {
    const note = calc.noteTemplate(
      area,
      unitLabel,
      distanceKm,
      stakes,
      hubs,
      repeaters
    )
    onOpenEnquiry('industry', note)
  }

  return (
    <div className="bg-surface border border-white/10 rounded-sm p-6 sm:p-8 space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
        <div className="space-y-1">
          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
            {calc.heading}
          </h3>
          <p className="text-sm text-ink-muted">{calc.subtitle}</p>
        </div>

        <div
          role="group"
          aria-label={calc.areaLabel}
          className="inline-flex border border-white/10 rounded-sm overflow-hidden tabular-mono text-xs"
        >
          <button
            type="button"
            aria-pressed={unit === 'ha'}
            onClick={() => setUnit('ha')}
            className={`px-3 py-1.5 cursor-pointer ${
              unit === 'ha'
                ? 'bg-emerald-accent text-obsidian font-semibold'
                : 'bg-obsidian text-ink-muted hover:text-ink'
            }`}
          >
            {calc.unitHa}
          </button>
          <button
            type="button"
            aria-pressed={unit === 'acre'}
            onClick={() => setUnit('acre')}
            className={`px-3 py-1.5 border-l border-white/10 cursor-pointer ${
              unit === 'acre'
                ? 'bg-emerald-accent text-obsidian font-semibold'
                : 'bg-obsidian text-ink-muted hover:text-ink'
            }`}
          >
            {calc.unitAcre}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Sliders */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2.5">
            <div className="flex justify-between text-sm">
              <label htmlFor="farm-area-slider" className="text-ink-muted">
                {calc.areaLabel}
              </label>
              <span className="tabular-mono text-ink">
                {area} {unitLabel}
              </span>
            </div>
            <input
              id="farm-area-slider"
              type="range"
              min="2"
              max={unit === 'ha' ? '500' : '1200'}
              step="2"
              value={area}
              onChange={(e) => setArea(Number(e.target.value))}
              className="w-full cp-range"
            />
          </div>

          <div className="space-y-2.5">
            <div className="flex justify-between text-sm">
              <label htmlFor="farm-dist-slider" className="text-ink-muted">
                {calc.distanceLabel}
              </label>
              <span className="tabular-mono text-emerald-bright">
                {distanceKm} km / 10 km
              </span>
            </div>
            <input
              id="farm-dist-slider"
              type="range"
              min="1"
              max="10"
              step="1"
              value={distanceKm}
              onChange={(e) => setDistanceKm(Number(e.target.value))}
              className="w-full cp-range"
            />
          </div>
        </div>

        {/* Tabular-Nums Readout */}
        <div className="lg:col-span-7 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 border border-white/10 divide-y sm:divide-y-0 sm:divide-x divide-white/10 bg-obsidian rounded-sm">
            <div className="p-4 space-y-1">
              <div className="text-xs text-ink-subtle">
                {calc.outputs.stakes}
              </div>
              <div className="tabular-mono text-3xl font-medium text-ink">
                {stakes}
              </div>
            </div>
            <div className="p-4 space-y-1">
              <div className="text-xs text-ink-subtle">{calc.outputs.hubs}</div>
              <div className="tabular-mono text-3xl font-medium text-ink">
                {hubs}
              </div>
            </div>
            <div className="p-4 space-y-1">
              <div className="text-xs text-ink-subtle">
                {calc.outputs.repeaters}
              </div>
              <div className="tabular-mono text-3xl font-medium text-emerald-bright">
                {repeaters}
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs text-ink-subtle leading-relaxed max-w-lg">
              {calc.assumptions}
            </p>
            <button
              type="button"
              onClick={handleQuote}
              className="shrink-0 px-5 py-2.5 bg-emerald-accent text-obsidian text-xs font-semibold rounded-sm hover:bg-emerald-bright transition-colors cursor-pointer"
            >
              {calc.cta}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
