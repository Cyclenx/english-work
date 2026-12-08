import { useState } from 'react'
import { ArrowUpRight, Minus, Plus, X } from 'lucide-react'
import { TRANSLATIONS } from './translations'

export default function OverlayUI({
  scrollProgress = 0,
  simulationMode,
  setSimulationMode,
}) {
  const [lang, setLang] = useState('en')
  const [networkTab, setNetworkTab] = useState('standard')
  const [areaUnit, setAreaUnit] = useState('hectares')
  const [farmArea, setFarmArea] = useState(14)
  const [maxDistanceKm, setMaxDistanceKm] = useState(6)

  const [openFaqIndex, setOpenFaqIndex] = useState(0)

  const [modalState, setModalState] = useState({
    open: false,
    type: 'order',
    selectedPackage: '',
  })
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    notes: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const t = TRANSLATIONS[lang]
  const activeTelemetry = t.telemetry.states[simulationMode]

  const phaseNumber =
    scrollProgress < 0.2
      ? '01'
      : scrollProgress < 0.52
        ? '02'
        : scrollProgress < 0.78
          ? '03'
          : '04'

  // Industry Farm Calculator
  const areaInHectares =
    areaUnit === 'hectares' ? farmArea : Math.max(1, farmArea * 0.4047)
  const recommendedStakes = Math.max(4, Math.ceil(areaInHectares * 1.4))
  const recommendedHubs = Math.max(1, Math.ceil(areaInHectares / 45))
  const recommendedRepeaters =
    maxDistanceKm <= 2 ? 0 : Math.ceil((maxDistanceKm - 1.5) / 3)

  const openModal = (type, selectedPackage) => {
    setSubmitted(false)
    setModalState({ open: true, type, selectedPackage })
  }

  const closeModal = () => {
    setModalState((prev) => ({ ...prev, open: false }))
  }

  const handleModalSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="relative z-10 pointer-events-none text-[#F4F4F5]">
      {/* ===================== 1. MINIMALIST TOP BAR ===================== */}
      <header className="fixed top-0 inset-x-0 z-40 pointer-events-auto bg-zinc-950/55 backdrop-blur-2xl border-b border-white/[0.08]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 h-14 flex items-center justify-between gap-4">
          <a href="#hero" className="flex items-center gap-3">
            <span className="h-2 w-2 bg-[#10B981] inline-block" />
            <span className="text-sm font-semibold tracking-tight text-[#F4F4F5]">
              CropPulse
            </span>
            <span className="hidden sm:inline-block h-3.5 w-px bg-white/15" />
            <span className="hidden sm:inline-block font-mono text-[10px] tracking-[0.16em] text-zinc-500">
              {t.brandTag}
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-xs font-mono uppercase tracking-[0.12em] text-zinc-400">
            <a href="#hardware" className="hover:text-[#F4F4F5] transition">
              {t.nav.hardware}
            </a>
            <a href="#telemetry" className="hover:text-[#F4F4F5] transition">
              {t.nav.telemetry}
            </a>
            <a href="#network" className="hover:text-[#F4F4F5] transition">
              {t.nav.network}
            </a>
            <a href="#packages" className="hover:text-[#F4F4F5] transition">
              {t.nav.packages}
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <div
              className="flex items-center border border-white/[0.08] bg-zinc-950/60 rounded-sm overflow-hidden font-mono text-[11px]"
              role="group"
              aria-label="Language switch"
            >
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2.5 py-1 transition cursor-pointer ${
                  lang === 'en'
                    ? 'bg-white/12 text-[#F4F4F5] font-semibold'
                    : 'text-zinc-500 hover:text-zinc-200'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('bm')}
                className={`px-2.5 py-1 transition cursor-pointer ${
                  lang === 'bm'
                    ? 'bg-white/12 text-[#F4F4F5] font-semibold'
                    : 'text-zinc-500 hover:text-zinc-200'
                }`}
              >
                BM
              </button>
            </div>

            <button
              type="button"
              onClick={() =>
                openModal(
                  'order',
                  `${t.packages.pro.name} (${t.packages.pro.price})`
                )
              }
              className="hidden sm:inline-flex items-center gap-1.5 rounded-sm bg-[#F4F4F5] px-3.5 py-1.5 text-xs font-semibold text-zinc-950 hover:bg-white transition cursor-pointer"
            >
              <span>{t.nav.cta}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* ===================== FIXED TOP-RIGHT MICRO-HUD (ZERO OVERLAP WITH CONTENT) ===================== */}
      <div className="fixed right-5 sm:right-8 top-[4.5rem] z-30 hidden lg:flex items-center gap-3 luxury-glass rounded-sm px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] text-zinc-400 tabular-nums">
        <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
        <span>
          {t.hero.coordLabel}{' '}
          <strong className="text-zinc-200 font-medium">
            {String(Math.round(scrollProgress * 100)).padStart(2, '0')}%
          </strong>
        </span>
        <span className="text-white/15">|</span>
        <span className="text-zinc-300">PHASE {phaseNumber}</span>
      </div>

      {/* ===================== 2. HERO (PHASE 1: 0%–20%) ===================== */}
      <section
        id="hero"
        className="min-h-screen flex items-center px-5 sm:px-8 lg:px-14 pt-24 pb-20"
      >
        <div className="mx-auto w-full max-w-[1380px] grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 pointer-events-auto space-y-6">
            <div className="font-mono text-[11px] tracking-[0.18em] text-zinc-400 flex items-center gap-2.5">
              <span className="h-px w-6 bg-[#10B981]" />
              <span>{t.hero.index}</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-semibold tracking-[-0.03em] leading-[1.05] text-[#F4F4F5]">
              {t.hero.headline}
            </h1>

            <p className="text-sm sm:text-base text-zinc-400 max-w-md leading-relaxed">
              {t.hero.subline}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#hardware"
                className="inline-flex items-center gap-2 rounded-sm bg-[#10B981] px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-zinc-950 hover:bg-[#34D399] transition"
              >
                <span>{t.hero.exploreBtn}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="#packages"
                className="inline-flex items-center gap-2 rounded-sm luxury-glass px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-[#F4F4F5] hover:border-white/25 transition"
              >
                <span>{t.hero.packagesBtn}</span>
              </a>
            </div>
          </div>
          {/* Right 6 columns breathe cleanly for off-center 3D luaran.glb */}
          <div className="hidden lg:block lg:col-span-6" />
        </div>
      </section>

      {/* ===================== 3. ENGINEERING TEARDOWN (PHASE 2: 20%–52%) ===================== */}
      <section
        id="hardware"
        className="min-h-[145vh] flex items-center px-5 sm:px-8 lg:px-14 py-28"
      >
        <div className="mx-auto w-full max-w-[1380px] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Technical Callouts */}
          <div className="lg:col-span-4 pointer-events-auto space-y-5">
            <div className="space-y-2 pb-2">
              <div className="font-mono text-[11px] tracking-[0.18em] text-[#10B981]">
                {t.teardown.index}
              </div>
              <h2 className="text-4xl md:text-5xl font-semibold tracking-[-0.03em] leading-[1.05] text-[#F4F4F5]">
                {t.teardown.heading}
              </h2>
            </div>

            {t.teardown.cards.slice(0, 2).map((card) => (
              <div
                key={card.code}
                className="luxury-glass rounded-sm p-5 space-y-2"
              >
                <div className="font-mono text-[10px] tracking-[0.16em] text-zinc-500">
                  {card.code}
                </div>
                <h3 className="text-sm font-semibold text-[#F4F4F5]">
                  {card.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Open Center Stage for X-Ray luaran.glb + dalaman.glb */}
          <div className="hidden lg:block lg:col-span-4" />

          {/* Right Callout: Zero-Waste Minimalist Architecture */}
          <div className="lg:col-span-4 pointer-events-auto">
            <div className="luxury-glass rounded-sm p-6 space-y-4">
              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-zinc-500">
                <span>{t.teardown.cards[2].code}</span>
                <span className="text-[#10B981]">EFFICIENCY SPEC</span>
              </div>
              <h3 className="text-base font-semibold text-[#F4F4F5]">
                {t.teardown.cards[2].title}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                {t.teardown.cards[2].desc}
              </p>
              <div className="border-t border-white/[0.08] pt-3.5 flex flex-wrap gap-2">
                {t.teardown.cards[2].specs.map((item) => (
                  <span
                    key={item}
                    className="font-mono text-[10px] tracking-[0.12em] border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-zinc-300 rounded-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== 4. LIVE FIELD TELEMETRY CONSOLE (PHASE 3: 52%–78%) ===================== */}
      <section
        id="telemetry"
        className="min-h-[125vh] flex items-center px-5 sm:px-8 lg:px-14 py-28"
      >
        <div className="mx-auto w-full max-w-[1380px] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Narrative */}
          <div className="lg:col-span-4 pointer-events-auto space-y-4">
            <div className="font-mono text-[11px] tracking-[0.18em] text-[#10B981]">
              {t.telemetry.index}
            </div>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-[-0.03em] leading-[1.05] text-[#F4F4F5]">
              {t.telemetry.heading}
            </h2>
            <p className="text-sm text-zinc-400 max-w-md leading-relaxed">
              {t.telemetry.desc}
            </p>
          </div>

          {/* Open Center Stage for Organic Wet Loam Soil + Waterline */}
          <div className="hidden lg:block lg:col-span-4" />

          {/* Right Luxury Glass Live Telemetry Console */}
          <div className="lg:col-span-4 pointer-events-auto">
            <div className="luxury-glass rounded-sm overflow-hidden">
              {/* Console Header */}
              <div className="px-5 py-3.5 border-b border-white/[0.08] flex items-center justify-between font-mono text-[10px] tracking-[0.14em]">
                <span className="text-zinc-400">{t.telemetry.consoleTitle}</span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-sm px-2 py-0.5 border ${
                    activeTelemetry.statusTone === 'ok'
                      ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                      : activeTelemetry.statusTone === 'warn'
                        ? 'border-amber-500/35 bg-amber-500/10 text-amber-300'
                        : 'border-red-500/35 bg-red-500/10 text-red-300'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      activeTelemetry.statusTone === 'ok'
                        ? 'bg-emerald-400'
                        : activeTelemetry.statusTone === 'warn'
                          ? 'bg-amber-400'
                          : 'bg-red-400'
                    }`}
                  />
                  {activeTelemetry.statusCode}
                </span>
              </div>

              {/* Subtle Status Pills (no heavy solid white blocks) */}
              <div className="px-5 py-3.5 border-b border-white/[0.08] space-y-2.5">
                <div className="font-mono text-[10px] tracking-[0.16em] text-zinc-500">
                  {t.telemetry.modeLabel}
                </div>
                <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                  {[
                    { id: 'normal', label: t.telemetry.modes.normal },
                    { id: 'dry', label: t.telemetry.modes.dry },
                    { id: 'acidic', label: t.telemetry.modes.acidic },
                  ].map((m) => {
                    const active = simulationMode === m.id
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setSimulationMode(m.id)}
                        className={`px-3 py-1.5 rounded-sm border transition cursor-pointer ${
                          active
                            ? m.id === 'normal'
                              ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-200'
                              : m.id === 'dry'
                                ? 'border-amber-400/50 bg-amber-500/15 text-amber-200'
                                : 'border-red-400/50 bg-red-500/15 text-red-200'
                            : 'border-white/[0.08] bg-white/[0.02] text-zinc-400 hover:text-zinc-200 hover:border-white/20'
                        }`}
                      >
                        {m.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Tabular-Nums Monospace Readouts */}
              <div className="divide-y divide-white/[0.08]">
                <div className="px-5 py-4 flex items-baseline justify-between">
                  <div>
                    <div className="font-mono text-[10px] tracking-[0.14em] text-zinc-500">
                      {t.telemetry.fields.moisture}
                    </div>
                    <div className="font-mono text-2xl font-semibold text-[#F4F4F5] tabular-nums mt-0.5">
                      {activeTelemetry.moistureVal}
                    </div>
                  </div>
                  <span
                    className={`font-mono text-[10px] tracking-[0.14em] ${
                      simulationMode === 'dry'
                        ? 'text-amber-400'
                        : 'text-[#10B981]'
                    }`}
                  >
                    {activeTelemetry.moistureNote}
                  </span>
                </div>

                <div className="px-5 py-4 flex items-baseline justify-between">
                  <div>
                    <div className="font-mono text-[10px] tracking-[0.14em] text-zinc-500">
                      {t.telemetry.fields.depth}
                    </div>
                    <div className="font-mono text-2xl font-semibold text-[#F4F4F5] tabular-nums mt-0.5">
                      {activeTelemetry.depthVal}
                    </div>
                  </div>
                  <span
                    className={`font-mono text-[10px] tracking-[0.14em] ${
                      simulationMode === 'dry'
                        ? 'text-amber-400'
                        : 'text-zinc-400'
                    }`}
                  >
                    {activeTelemetry.depthNote}
                  </span>
                </div>

                <div className="px-5 py-4 flex items-baseline justify-between">
                  <div>
                    <div className="font-mono text-[10px] tracking-[0.14em] text-zinc-500">
                      {t.telemetry.fields.ph}
                    </div>
                    <div className="font-mono text-2xl font-semibold text-[#F4F4F5] tabular-nums mt-0.5">
                      {activeTelemetry.phVal}
                    </div>
                  </div>
                  <span
                    className={`font-mono text-[10px] tracking-[0.14em] ${
                      simulationMode === 'acidic'
                        ? 'text-red-400'
                        : 'text-[#10B981]'
                    }`}
                  >
                    {activeTelemetry.phNote}
                  </span>
                </div>
              </div>

              <div className="px-5 py-3.5 bg-white/[0.02] border-t border-white/[0.08] text-xs text-zinc-400">
                {activeTelemetry.advisory}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== 5. NETWORK ARCHITECTURE (PHASE 4: 78%–100%) ===================== */}
      <section
        id="network"
        className="min-h-screen flex items-center px-5 sm:px-8 lg:px-14 py-28"
      >
        <div className="mx-auto w-full max-w-[1380px] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 pointer-events-auto">
            <div className="luxury-glass rounded-sm overflow-hidden">
              <div className="p-6 border-b border-white/[0.08] space-y-5">
                <div className="space-y-1.5">
                  <div className="font-mono text-[11px] tracking-[0.18em] text-[#10B981]">
                    {t.network.index}
                  </div>
                  <h2 className="text-3xl md:text-4xl font-semibold tracking-[-0.03em] leading-[1.05] text-[#F4F4F5]">
                    {t.network.heading}
                  </h2>
                </div>

                {/* Segmented Toggle */}
                <div className="grid grid-cols-2 border border-white/[0.08] rounded-sm overflow-hidden font-mono text-[11px] bg-zinc-950/50">
                  <button
                    type="button"
                    onClick={() => setNetworkTab('standard')}
                    className={`py-2.5 px-3 transition cursor-pointer border-r border-white/[0.08] ${
                      networkTab === 'standard'
                        ? 'bg-emerald-500/15 text-emerald-200 font-semibold'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    {t.network.tabs.standard}
                  </button>
                  <button
                    type="button"
                    onClick={() => setNetworkTab('industry')}
                    className={`py-2.5 px-3 transition cursor-pointer ${
                      networkTab === 'industry'
                        ? 'bg-emerald-500/15 text-emerald-200 font-semibold'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    {t.network.tabs.industry}
                  </button>
                </div>
              </div>

              {(() => {
                const mode =
                  networkTab === 'standard'
                    ? t.network.standard
                    : t.network.industry
                return (
                  <div>
                    <div className="p-6 space-y-4">
                      <div className="font-mono text-[10px] tracking-[0.16em] text-zinc-500">
                        {mode.code}
                      </div>
                      <h3 className="text-lg font-semibold text-[#F4F4F5]">
                        {mode.title}
                      </h3>
                      <p className="text-sm text-zinc-400 leading-relaxed">
                        {mode.desc}
                      </p>

                      <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 font-mono text-[10px] tracking-[0.1em]">
                        {mode.nodes.map((node, idx) => (
                          <div
                            key={node}
                            className="flex sm:flex-1 items-center gap-2"
                          >
                            <div className="w-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-2.5 text-center text-zinc-200 rounded-sm">
                              {node}
                            </div>
                            {idx < mode.nodes.length - 1 && (
                              <span className="hidden sm:inline text-[#10B981]">
                                —
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-3 border-t border-white/[0.08] divide-x divide-white/[0.08] bg-white/[0.02]">
                      {mode.specs.map((s) => (
                        <div key={s.k} className="p-3.5">
                          <div className="font-mono text-[9px] tracking-[0.14em] text-zinc-500">
                            {s.k}
                          </div>
                          <div className="font-mono text-xs text-zinc-200 mt-1">
                            {s.v}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              })()}
            </div>
          </div>
          <div className="hidden lg:block lg:col-span-7" />
        </div>
      </section>

      {/* ===================== LOWER EDITORIAL ARCHITECTURE ===================== */}
      <div className="relative bg-gradient-to-b from-transparent via-[#050706]/95 to-[#050706] border-t border-white/[0.08] pointer-events-auto">
        {/* ===================== 6. PACKAGES & INDUSTRY FARM CALCULATOR ===================== */}
        <section
          id="packages"
          className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-14 py-28 space-y-16"
        >
          <div className="border-b border-white/[0.08] pb-6 space-y-2">
            <div className="font-mono text-[11px] tracking-[0.18em] text-[#10B981]">
              {t.packages.index}
            </div>
            <h2 className="text-4xl md:text-6xl font-semibold tracking-[-0.03em] leading-[1.05] text-[#F4F4F5]">
              {t.packages.heading}
            </h2>
          </div>

          {/* Standard Series */}
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <h3 className="font-mono text-xs tracking-[0.18em] text-zinc-200">
                {t.packages.stdHeader}
              </h3>
              <p className="text-xs text-zinc-500">{t.packages.stdSub}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Option 1: CropPulse Lite RM169 */}
              <div className="luxury-glass rounded-sm p-7 sm:p-9 flex flex-col justify-between space-y-8">
                <div className="space-y-5">
                  <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-zinc-500">
                    <span>{t.packages.lite.code}</span>
                    <span>{t.packages.lite.unit}</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <h4 className="text-2xl font-semibold tracking-tight text-[#F4F4F5]">
                      {t.packages.lite.name}
                    </h4>
                    <span className="font-mono text-3xl font-semibold text-[#F4F4F5] tabular-nums">
                      {t.packages.lite.price}
                    </span>
                  </div>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {t.packages.lite.desc}
                  </p>
                  <ul className="border-t border-white/[0.08] pt-5 space-y-2.5 text-sm text-zinc-300">
                    {t.packages.lite.features.map((f) => (
                      <li key={f} className="flex items-start gap-3">
                        <span className="font-mono text-[#10B981] text-xs mt-0.5">
                          +
                        </span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    openModal(
                      'order',
                      `${t.packages.lite.name} (${t.packages.lite.price})`
                    )
                  }
                  className="w-full rounded-sm border border-white/15 bg-white/[0.03] py-3 text-xs font-mono uppercase tracking-[0.14em] text-[#F4F4F5] hover:bg-[#F4F4F5] hover:text-zinc-950 transition cursor-pointer"
                >
                  {t.packages.lite.cta}
                </button>
              </div>

              {/* Option 2: CropPulse Pro Pack RM199 */}
              <div className="luxury-glass rounded-sm p-7 sm:p-9 flex flex-col justify-between space-y-8 border-emerald-500/25">
                <div className="space-y-5">
                  <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em]">
                    <span className="text-zinc-500">{t.packages.pro.code}</span>
                    <span className="text-[#10B981]">{t.packages.pro.badge}</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <h4 className="text-2xl font-semibold tracking-tight text-[#F4F4F5]">
                      {t.packages.pro.name}
                    </h4>
                    <span className="font-mono text-3xl font-semibold text-[#F4F4F5] tabular-nums">
                      {t.packages.pro.price}
                    </span>
                  </div>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {t.packages.pro.desc}
                  </p>
                  <ul className="border-t border-white/[0.08] pt-5 space-y-2.5 text-sm text-zinc-200">
                    {t.packages.pro.features.map((f) => (
                      <li key={f} className="flex items-start gap-3">
                        <span className="font-mono text-[#10B981] text-xs mt-0.5">
                          +
                        </span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    openModal(
                      'order',
                      `${t.packages.pro.name} (${t.packages.pro.price})`
                    )
                  }
                  className="w-full rounded-sm bg-[#10B981] py-3 text-xs font-mono font-semibold uppercase tracking-[0.14em] text-zinc-950 hover:bg-[#34D399] transition cursor-pointer"
                >
                  {t.packages.pro.cta}
                </button>
              </div>
            </div>
          </div>

          {/* Commercial Series + Farm Calculator */}
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <h3 className="font-mono text-xs tracking-[0.18em] text-zinc-200">
                {t.packages.indHeader}
              </h3>
              <p className="text-xs text-zinc-500">{t.packages.indSub}</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Option 3: CropPulse Industry */}
              <div className="lg:col-span-5 luxury-glass rounded-sm p-7 sm:p-9 flex flex-col justify-between space-y-8">
                <div className="space-y-5">
                  <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-zinc-500">
                    <span>{t.packages.industry.code}</span>
                    <span>{t.packages.industry.unit}</span>
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-2xl font-semibold tracking-tight text-[#F4F4F5]">
                      {t.packages.industry.name}
                    </h4>
                    <div className="font-mono text-2xl font-semibold text-[#10B981]">
                      {t.packages.industry.price}
                    </div>
                  </div>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {t.packages.industry.desc}
                  </p>
                  <ul className="border-t border-white/[0.08] pt-5 space-y-2.5 text-sm text-zinc-300">
                    {t.packages.industry.features.map((f) => (
                      <li key={f} className="flex items-start gap-3">
                        <span className="font-mono text-[#10B981] text-xs mt-0.5">
                          +
                        </span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => openModal('quote', t.packages.industry.name)}
                  className="w-full rounded-sm bg-[#F4F4F5] py-3 text-xs font-mono font-semibold uppercase tracking-[0.14em] text-zinc-950 hover:bg-white transition cursor-pointer"
                >
                  {t.packages.industry.cta}
                </button>
              </div>

              {/* Interactive Industry Farm Calculator */}
              <div className="lg:col-span-7 luxury-glass rounded-sm p-7 sm:p-9 flex flex-col justify-between space-y-8">
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
                    <div>
                      <div className="font-mono text-[10px] tracking-[0.16em] text-zinc-500">
                        {t.packages.calc.code}
                      </div>
                      <h4 className="text-lg font-semibold text-[#F4F4F5] mt-0.5">
                        {t.packages.calc.title}
                      </h4>
                    </div>

                    <div className="flex border border-white/[0.08] bg-zinc-950/50 rounded-sm overflow-hidden font-mono text-[10px]">
                      <button
                        type="button"
                        onClick={() => setAreaUnit('hectares')}
                        className={`px-3 py-1.5 cursor-pointer transition ${
                          areaUnit === 'hectares'
                            ? 'bg-emerald-500/15 text-emerald-200 font-semibold'
                            : 'text-zinc-500 hover:text-zinc-200'
                        }`}
                      >
                        {t.packages.calc.hectares}
                      </button>
                      <button
                        type="button"
                        onClick={() => setAreaUnit('acres')}
                        className={`px-3 py-1.5 cursor-pointer transition ${
                          areaUnit === 'acres'
                            ? 'bg-emerald-500/15 text-emerald-200 font-semibold'
                            : 'text-zinc-500 hover:text-zinc-200'
                        }`}
                      >
                        {t.packages.calc.acres}
                      </button>
                    </div>
                  </div>

                  {/* Sliders */}
                  <div className="space-y-6">
                    <div className="space-y-2.5">
                      <div className="flex justify-between font-mono text-xs tabular-nums">
                        <span className="text-zinc-500">
                          {t.packages.calc.areaLabel}
                        </span>
                        <span className="text-[#F4F4F5]">
                          {farmArea}{' '}
                          {areaUnit === 'hectares'
                            ? t.packages.calc.hectares
                            : t.packages.calc.acres}
                        </span>
                      </div>
                      <input
                        type="range"
                        min="2"
                        max={areaUnit === 'hectares' ? '120' : '300'}
                        step="1"
                        value={farmArea}
                        onChange={(e) =>
                          setFarmArea(parseInt(e.target.value, 10))
                        }
                        className="w-full industrial-slider"
                      />
                    </div>

                    <div className="space-y-2.5">
                      <div className="flex justify-between font-mono text-xs tabular-nums">
                        <span className="text-zinc-500">
                          {t.packages.calc.distLabel}
                        </span>
                        <span className="text-[#10B981]">
                          {maxDistanceKm.toFixed(1)} KM / 10.0 KM
                        </span>
                      </div>
                      <input
                        type="range"
                        min="1"
                        max="10"
                        step="0.5"
                        value={maxDistanceKm}
                        onChange={(e) =>
                          setMaxDistanceKm(parseFloat(e.target.value))
                        }
                        className="w-full industrial-slider"
                      />
                    </div>
                  </div>

                  {/* Tabular Monospace Readout Table */}
                  <div className="grid grid-cols-3 border border-white/[0.08] divide-x divide-white/[0.08] bg-white/[0.02]">
                    <div className="p-4">
                      <div className="font-mono text-[10px] tracking-[0.12em] text-zinc-500">
                        {t.packages.calc.outStakes}
                      </div>
                      <div className="font-mono text-3xl font-semibold text-[#F4F4F5] tabular-nums mt-1">
                        {String(recommendedStakes).padStart(2, '0')}
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="font-mono text-[10px] tracking-[0.12em] text-zinc-500">
                        {t.packages.calc.outHubs}
                      </div>
                      <div className="font-mono text-3xl font-semibold text-[#F4F4F5] tabular-nums mt-1">
                        {String(recommendedHubs).padStart(2, '0')}
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="font-mono text-[10px] tracking-[0.12em] text-zinc-500">
                        {t.packages.calc.outRepeaters}
                      </div>
                      <div className="font-mono text-3xl font-semibold text-[#10B981] tabular-nums mt-1">
                        {String(recommendedRepeaters).padStart(2, '0')}
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    openModal(
                      'quote',
                      `CropPulse Industry — ${recommendedStakes} Stakes / ${recommendedHubs} Hub / ${recommendedRepeaters} Repeaters (${farmArea} ${areaUnit}, ${maxDistanceKm} km)`
                    )
                  }
                  className="w-full rounded-sm border border-white/15 bg-white/[0.03] py-3 text-xs font-mono uppercase tracking-[0.14em] text-[#F4F4F5] hover:border-[#10B981] hover:text-[#10B981] transition cursor-pointer"
                >
                  {t.packages.calc.cta}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ===================== 7. SEPARATE COMPANY DRONE & CREW RENTAL SERVICE ===================== */}
        <section className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-14 py-10">
          <div className="luxury-glass rounded-sm p-8 sm:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] tracking-[0.16em]">
                  <span className="text-zinc-500">{t.drone.index}</span>
                  <span className="border border-white/15 bg-white/[0.03] px-2.5 py-0.5 text-zinc-200 rounded-sm">
                    {t.drone.notice}
                  </span>
                </div>
                <h2 className="text-3xl md:text-4xl font-semibold tracking-[-0.03em] leading-[1.05] text-[#F4F4F5]">
                  {t.drone.title}
                </h2>
                <p className="text-sm text-zinc-400 leading-relaxed max-w-2xl">
                  {t.drone.desc}
                </p>
              </div>

              <div className="lg:col-span-5 space-y-5">
                <div className="border border-white/[0.08] divide-y divide-white/[0.08] bg-white/[0.02]">
                  {t.drone.points.map((pt) => (
                    <div
                      key={pt.k}
                      className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs"
                    >
                      <span className="font-mono text-[10px] tracking-[0.14em] text-zinc-500">
                        {pt.k}
                      </span>
                      <span className="text-zinc-200">{pt.v}</span>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => openModal('drone', t.drone.title)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-sm bg-[#F4F4F5] px-6 py-3 text-xs font-mono font-semibold uppercase tracking-[0.12em] text-zinc-950 hover:bg-white transition cursor-pointer"
                >
                  <span>{t.drone.cta}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ===================== 8. TECH SPECS TABLE & FAQ ACCORDION ===================== */}
        <section className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-14 py-24 space-y-12">
          <div className="font-mono text-[11px] tracking-[0.18em] text-[#10B981]">
            {t.specs.index}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* 1px-Bordered Specification Table */}
            <div className="lg:col-span-6 space-y-5">
              <h3 className="text-2xl font-semibold tracking-tight text-[#F4F4F5]">
                {t.specs.specsTitle}
              </h3>
              <div className="luxury-glass rounded-sm divide-y divide-white/[0.08]">
                {t.specs.rows.map((row) => (
                  <div
                    key={row.k}
                    className="p-4 grid grid-cols-1 sm:grid-cols-12 gap-2 text-xs sm:text-sm"
                  >
                    <div className="sm:col-span-4 font-mono text-[10px] tracking-[0.14em] text-zinc-500 pt-0.5">
                      {row.k}
                    </div>
                    <div className="sm:col-span-8 text-zinc-200">{row.v}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Minimal Accordion FAQs */}
            <div className="lg:col-span-6 space-y-5">
              <h3 className="text-2xl font-semibold tracking-tight text-[#F4F4F5]">
                {t.specs.faqTitle}
              </h3>
              <div className="luxury-glass rounded-sm divide-y divide-white/[0.08]">
                {t.specs.faqs.map((item, idx) => {
                  const isOpen = openFaqIndex === idx
                  return (
                    <div key={item.q}>
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                        className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-white/[0.02] transition cursor-pointer"
                      >
                        <span className="text-sm font-medium text-[#F4F4F5]">
                          {item.q}
                        </span>
                        {isOpen ? (
                          <Minus className="h-4 w-4 text-[#10B981] shrink-0" />
                        ) : (
                          <Plus className="h-4 w-4 text-zinc-500 shrink-0" />
                        )}
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-5 text-sm text-zinc-400 leading-relaxed">
                          {item.a}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ===================== FOOTER ===================== */}
        <footer className="border-t border-white/[0.08]">
          <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-14 py-8 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[10px] tracking-[0.16em] text-zinc-500">
            <span>{t.footer.left}</span>
            <span>{t.footer.right}</span>
          </div>
        </footer>
      </div>

      {/* ===================== LUXURY GLASS ORDER / QUOTE MODAL ===================== */}
      {modalState.open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4 pointer-events-auto"
          data-lenis-prevent
        >
          <div className="w-full max-w-lg luxury-glass rounded-sm overflow-hidden bg-zinc-950/85">
            <div className="px-6 py-4 border-b border-white/[0.08] flex items-center justify-between">
              <h3 className="text-base font-semibold tracking-tight text-[#F4F4F5]">
                {modalState.type === 'quote'
                  ? t.modal.titleQuote
                  : modalState.type === 'drone'
                    ? t.modal.titleDrone
                    : t.modal.titleOrder}
              </h3>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close modal"
                className="text-zinc-500 hover:text-[#F4F4F5] transition cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {submitted ? (
              <div className="p-8 space-y-4">
                <div className="flex items-center gap-2 font-mono text-xs text-[#10B981]">
                  <span className="h-2 w-2 bg-[#10B981]" />
                  <span>{t.modal.doneTitle}</span>
                </div>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {t.modal.doneDesc}
                </p>
                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-sm bg-[#F4F4F5] px-5 py-2.5 text-xs font-mono font-semibold uppercase tracking-[0.12em] text-zinc-950 hover:bg-white transition cursor-pointer"
                >
                  {t.modal.close}
                </button>
              </div>
            ) : (
              <form onSubmit={handleModalSubmit} className="p-6 space-y-4">
                <div className="border border-white/[0.08] bg-white/[0.03] px-3.5 py-2.5 rounded-sm">
                  <div className="font-mono text-[9px] tracking-[0.16em] text-zinc-500">
                    {t.modal.selected}
                  </div>
                  <div className="font-mono text-xs text-[#10B981] mt-0.5">
                    {modalState.selectedPackage}
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-[10px] tracking-[0.14em] text-zinc-500 mb-1.5">
                    {t.modal.name}
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full rounded-sm bg-black/50 border border-white/10 px-3.5 py-2.5 text-sm text-[#F4F4F5] focus:border-[#10B981] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-[10px] tracking-[0.14em] text-zinc-500 mb-1.5">
                      {t.modal.email}
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full rounded-sm bg-black/50 border border-white/10 px-3.5 py-2.5 text-sm text-[#F4F4F5] focus:border-[#10B981] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] tracking-[0.14em] text-zinc-500 mb-1.5">
                      {t.modal.phone}
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full rounded-sm bg-black/50 border border-white/10 px-3.5 py-2.5 text-sm text-[#F4F4F5] focus:border-[#10B981] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-[10px] tracking-[0.14em] text-zinc-500 mb-1.5">
                    {t.modal.notes}
                  </label>
                  <textarea
                    rows={3}
                    value={formData.notes}
                    onChange={(e) =>
                      setFormData({ ...formData, notes: e.target.value })
                    }
                    className="w-full rounded-sm bg-black/50 border border-white/10 px-3.5 py-2.5 text-sm text-[#F4F4F5] focus:border-[#10B981] focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-sm bg-[#10B981] py-3 text-xs font-mono font-semibold uppercase tracking-[0.14em] text-zinc-950 hover:bg-[#34D399] transition cursor-pointer"
                >
                  {t.modal.submit}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
