import { useI18n } from '../i18n'

export default function Footer() {
  const { t } = useI18n()

  return (
    <footer className="bg-surface border-t border-white/10 py-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-ink-muted">
        <div className="space-y-1">
          <div className="font-display text-base font-semibold text-ink">
            {t.nav.brand}
          </div>
          <div>{t.footer.rights}</div>
        </div>
        <p className="tabular-mono text-[11px] text-ink-subtle">
          {t.footer.notice}
        </p>
      </div>
    </footer>
  )
}
