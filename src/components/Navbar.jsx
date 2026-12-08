import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useI18n } from '../i18n'

const NAV_IDS = [
  'highlights',
  'lineup',
  'durability',
  'demonstration',
  'packages',
  'faq',
]

export default function Navbar({ onOpenEnquiry }) {
  const { lang, setLang, t } = useI18n()
  const [activeId, setActiveId] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    let ticking = false

    const updateActive = () => {
      ticking = false
      const offset = 150
      let current = ''
      for (const id of NAV_IDS) {
        const el = document.getElementById(id)
        if (!el) continue
        if (el.getBoundingClientRect().top <= offset) {
          current = id
        }
      }
      setActiveId(current)
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        window.requestAnimationFrame(updateActive)
      }
    }

    updateActive()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <header className="sticky top-0 z-40 bg-obsidian/90 backdrop-blur-md border-b border-white/10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 h-14 flex items-center justify-between gap-4">
        <a href="#home" className="flex items-center gap-2.5 text-ink">
          <span className="h-2 w-2 bg-emerald-accent inline-block" />
          <span className="font-display text-lg font-semibold tracking-tight">
            {t.nav.brand}
          </span>
          <span className="hidden xl:inline h-3.5 w-px bg-white/15" />
          <span className="hidden xl:inline tabular-mono text-[10px] tracking-[0.16em] text-ink-subtle">
            {t.nav.company}
          </span>
        </a>

        {/* Desktop Sub-Nav Jump Links */}
        <nav
          aria-label="Product sections"
          className="hidden lg:flex items-center gap-6 text-xs font-medium tracking-wide text-ink-muted"
        >
          {NAV_IDS.map((id) => {
            const isActive = activeId === id
            return (
              <a
                key={id}
                href={`#${id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`py-1 border-b-2 transition-colors ${
                  isActive
                    ? 'border-emerald-accent text-ink'
                    : 'border-transparent hover:text-ink'
                }`}
              >
                {t.nav.links[id]}
              </a>
            )
          })}
        </nav>

        {/* Right Controls: EN / BM Toggle + Primary CTA */}
        <div className="flex items-center gap-2.5">
          <div
            role="group"
            aria-label={t.nav.langLabel}
            className="inline-flex border border-white/10 rounded-sm overflow-hidden tabular-mono text-[11px]"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`px-2.5 py-1 cursor-pointer transition-colors ${
                lang === 'en'
                  ? 'bg-ink text-obsidian font-semibold'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('bm')}
              aria-pressed={lang === 'bm'}
              className={`px-2.5 py-1 border-l border-white/10 cursor-pointer transition-colors ${
                lang === 'bm'
                  ? 'bg-ink text-obsidian font-semibold'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              BM
            </button>
          </div>

          <button
            type="button"
            onClick={() => onOpenEnquiry('pro', t.packages.tiers[1].note)}
            className="hidden sm:inline-block px-3.5 py-1.5 bg-emerald-accent text-obsidian text-xs font-semibold rounded-sm hover:bg-emerald-bright transition-colors cursor-pointer"
          >
            {t.nav.cta}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-subnav"
            aria-label={menuOpen ? t.nav.menuClose : t.nav.menuOpen}
            className="lg:hidden p-1.5 border border-white/10 rounded-sm text-ink cursor-pointer"
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <nav
          id="mobile-subnav"
          aria-label="Mobile sections"
          className="lg:hidden bg-surface border-t border-white/10 px-5 py-3"
        >
          <ul className="divide-y divide-white/10">
            {NAV_IDS.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setMenuOpen(false)}
                  className={`block py-2.5 text-sm ${
                    activeId === id ? 'text-emerald-bright font-medium' : 'text-ink-muted'
                  }`}
                >
                  {t.nav.links[id]}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false)
              onOpenEnquiry('pro', t.packages.tiers[1].note)
            }}
            className="mt-3 w-full py-2.5 bg-emerald-accent text-obsidian text-xs font-semibold rounded-sm cursor-pointer"
          >
            {t.nav.cta}
          </button>
        </nav>
      )}
    </header>
  )
}
