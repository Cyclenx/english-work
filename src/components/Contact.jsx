import { SITE_CONFIG } from '../config'
import { useI18n } from '../i18n'
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  WhatsAppIcon,
} from './icons/Social'

export default function Contact({ onOpenEnquiry }) {
  const { t } = useI18n()

  return (
    <section id="contact" className="bg-obsidian py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="bg-surface border border-white/10 rounded-sm p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink">
              {t.contact.heading}
            </h2>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed max-w-xl">
              {t.contact.subtitle}
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onOpenEnquiry('pro', '')}
                className="px-6 py-3 bg-emerald-accent text-obsidian text-xs font-semibold uppercase tracking-wider rounded-sm hover:bg-emerald-bright transition-colors cursor-pointer"
              >
                {t.contact.openModalCta}
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-8 space-y-5">
            <div className="space-y-1">
              <div className="tabular-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                {t.contact.emailLabel}
              </div>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="tabular-mono text-sm text-emerald-bright hover:underline underline-offset-4"
              >
                {SITE_CONFIG.email}
              </a>
            </div>

            <div className="space-y-2">
              <div className="tabular-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                {t.contact.socialLabel}
              </div>
              <div className="flex items-center gap-2.5">
                <a
                  href={SITE_CONFIG.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="p-2 bg-obsidian border border-white/10 rounded-sm text-ink-muted hover:text-ink hover:border-white/30 transition-colors"
                >
                  <InstagramIcon />
                </a>
                <a
                  href={SITE_CONFIG.socials.facebook}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="p-2 bg-obsidian border border-white/10 rounded-sm text-ink-muted hover:text-ink hover:border-white/30 transition-colors"
                >
                  <FacebookIcon />
                </a>
                <a
                  href={SITE_CONFIG.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="p-2 bg-obsidian border border-white/10 rounded-sm text-ink-muted hover:text-ink hover:border-white/30 transition-colors"
                >
                  <LinkedInIcon />
                </a>
                <a
                  href={SITE_CONFIG.socials.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp"
                  className="p-2 bg-obsidian border border-white/10 rounded-sm text-ink-muted hover:text-ink hover:border-white/30 transition-colors"
                >
                  <WhatsAppIcon />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
