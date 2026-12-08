import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { useI18n } from '../i18n'

export default function FAQ() {
  const { t } = useI18n()
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section
      id="faq"
      className="bg-surface/40 border-b border-white/10 py-20 sm:py-24 scroll-mt-14"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink">
              {t.faq.heading}
            </h2>
          </div>

          <div className="lg:col-span-8 border-t border-white/10 divide-y divide-white/10">
            {t.faq.items.map((item, idx) => {
              const isOpen = openIndex === idx
              const panelId = `faq-panel-${idx}`
              const buttonId = `faq-btn-${idx}`

              return (
                <div key={item.q}>
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer text-ink hover:text-emerald-bright transition-colors"
                    >
                      <span className="text-base font-medium">{item.q}</span>
                      {isOpen ? (
                        <Minus
                          className="w-4 h-4 shrink-0 text-emerald-accent"
                          aria-hidden="true"
                        />
                      ) : (
                        <Plus
                          className="w-4 h-4 shrink-0 text-ink-subtle"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    hidden={!isOpen}
                    className="pb-5 pr-8 text-sm text-ink-muted leading-relaxed max-w-2xl"
                  >
                    {item.a}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
