import { useCallback, useState } from 'react'
import { I18nProvider, useI18n } from './i18n'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import HighlightsStrip from './components/HighlightsStrip'
import LineupSection from './components/LineupSection'
import DurabilitySection from './components/DurabilitySection'
import About from './components/About'
import Demo from './components/Demo'
import PackagesSection from './components/PackagesSection'
import DroneRentalBand from './components/DroneRentalBand'
import Gallery from './components/Gallery'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'
import EnquiryModal from './components/EnquiryModal'

function FlagshipPage() {
  const { t } = useI18n()
  const [modalOpen, setModalOpen] = useState(false)
  const [requestType, setRequestType] = useState('pro')
  const [message, setMessage] = useState('')

  const handleOpenEnquiry = useCallback((type = 'pro', note = '') => {
    setRequestType(type)
    setMessage(note)
    setModalOpen(true)
  }, [])

  return (
    <div className="min-h-screen bg-obsidian text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-emerald-accent focus:text-obsidian focus:rounded-sm"
      >
        {t.skipLink}
      </a>

      {/* 1. Sticky Product Sub-Navigation Bar */}
      <Navbar onOpenEnquiry={handleOpenEnquiry} />

      <main id="main-content">
        {/* 2. Scene 01 — Home / Hero */}
        <Hero />

        {/* 3. Scene 02 & 03 — Catch the Highlights Strip */}
        <HighlightsStrip />

        {/* 4. Scene 04 — Lineup, Angle Presets & Coverage Comparison */}
        <LineupSection />

        {/* 5. Durability & Zero-Waste Engineering Philosophy */}
        <DurabilitySection />

        {/* 6. About AgriSense Tech Sdn. Bhd. */}
        <About />

        {/* 7. Scene 05 & 06 — Interactive Demonstration (Telemetry + Network) */}
        <Demo onOpenEnquiry={handleOpenEnquiry} />

        {/* 8. Packages & Interactive Industry Farm Calculator */}
        <PackagesSection onOpenEnquiry={handleOpenEnquiry} />

        {/* 9. Scene 07 — Separate Company Drone & Crew Rental Service */}
        <DroneRentalBand onOpenEnquiry={handleOpenEnquiry} />

        {/* 10. Gallery, FAQ & Contact */}
        <Gallery />
        <FAQ />
        <Contact onOpenEnquiry={handleOpenEnquiry} />
      </main>

      <Footer />

      <EnquiryModal
        isOpen={modalOpen}
        requestType={requestType}
        setRequestType={setRequestType}
        message={message}
        setMessage={setMessage}
        onClose={() => setModalOpen(false)}
      />
    </div>
  )
}

export default function App() {
  return (
    <I18nProvider>
      <FlagshipPage />
    </I18nProvider>
  )
}
