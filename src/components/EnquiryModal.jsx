import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { SITE_CONFIG } from '../config'
import { useI18n } from '../i18n'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function EnquiryModal({
  isOpen,
  requestType,
  setRequestType,
  message,
  setMessage,
  onClose,
}) {
  const { t } = useI18n()
  const dialogRef = useRef(null)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [location, setLocation] = useState('')
  const [quantity, setQuantity] = useState('1')
  const [errors, setErrors] = useState({})
  const [readySummary, setReadySummary] = useState(false)

  useEffect(() => {
    if (!isOpen) return undefined
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const m = t.modal
  const showQuantity = requestType === 'lite' || requestType === 'pro'
  const selectedLabel = m.options[requestType]

  const handleSubmit = (e) => {
    e.preventDefault()
    const next = {}
    if (!name.trim()) next.name = m.errors.nameRequired
    if (!email.trim()) {
      next.email = m.errors.emailRequired
    } else if (!EMAIL_REGEX.test(email.trim())) {
      next.email = m.errors.emailInvalid
    }
    if (showQuantity && (!Number.isInteger(Number(quantity)) || Number(quantity) < 1)) {
      next.quantity = m.errors.quantityInvalid
    }
    if (!message.trim()) next.message = m.errors.messageRequired

    setErrors(next)
    if (Object.keys(next).length === 0) {
      setReadySummary(true)
    }
  }

  const mailLines = [
    `${m.requestType}: ${selectedLabel}`,
    `${m.name}: ${name.trim()}`,
    `${m.email}: ${email.trim()}`,
    phone.trim() ? `${m.phone}: ${phone.trim()}` : null,
    location.trim() ? `${m.location}: ${location.trim()}` : null,
    showQuantity ? `${m.quantity}: ${quantity}` : null,
    '',
    `${m.message}:`,
    message.trim(),
  ].filter((line) => line !== null)

  const mailtoHref = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
    `${m.mailSubjectPrefix} - ${selectedLabel}`
  )}&body=${encodeURIComponent(mailLines.join('\n'))}`

  return (
    <div
      className="fixed inset-0 z-50 bg-obsidian/85 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          setReadySummary(false)
          onClose()
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={m.title}
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-surface border border-white/15 rounded-sm"
      >
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between gap-4">
          <h3 className="font-display text-xl font-semibold text-ink">
            {readySummary ? m.summaryTitle : m.title}
          </h3>
          <button
            type="button"
            onClick={() => {
              setReadySummary(false)
              onClose()
            }}
            aria-label={m.close}
            className="p-1 text-ink-muted hover:text-ink cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {readySummary ? (
          <div className="p-6 space-y-5">
            <p className="text-sm text-ink-muted leading-relaxed">
              {m.summaryDesc}
            </p>
            <dl className="border-t border-white/10 divide-y divide-white/10 text-sm">
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-ink-subtle">{m.requestType}</dt>
                <dd className="text-emerald-bright font-medium text-right">
                  {selectedLabel}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-ink-subtle">{m.name}</dt>
                <dd className="text-ink text-right">{name}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-ink-subtle">{m.email}</dt>
                <dd className="tabular-mono text-ink text-right">{email}</dd>
              </div>
              {showQuantity && (
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-ink-subtle">{m.quantity}</dt>
                  <dd className="tabular-mono text-ink text-right">{quantity}</dd>
                </div>
              )}
              <div className="py-2.5 space-y-1">
                <dt className="text-ink-subtle">{m.message}</dt>
                <dd className="text-ink whitespace-pre-wrap">{message}</dd>
              </div>
            </dl>
            <div className="flex flex-wrap justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setReadySummary(false)}
                className="px-4 py-2.5 border border-white/15 text-xs font-medium text-ink rounded-sm hover:border-white/35 cursor-pointer"
              >
                {m.backEdit}
              </button>
              <a
                href={mailtoHref}
                className="px-5 py-2.5 bg-emerald-accent text-obsidian text-xs font-semibold uppercase tracking-wider rounded-sm hover:bg-emerald-bright transition-colors"
              >
                {m.openMail}
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="p-6 space-y-4">
            <fieldset className="space-y-2">
              <legend className="tabular-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                {m.requestType}
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {['lite', 'pro', 'industry', 'drone'].map((key) => {
                  const checked = requestType === key
                  return (
                    <label
                      key={key}
                      className={`flex items-center gap-2.5 px-3 py-2.5 border rounded-sm text-xs cursor-pointer transition-colors ${
                        checked
                          ? 'border-emerald-accent bg-emerald-accent/10 text-ink font-medium'
                          : 'border-white/10 bg-obsidian text-ink-muted hover:text-ink'
                      }`}
                    >
                      <input
                        type="radio"
                        name="modalRequestType"
                        value={key}
                        checked={checked}
                        onChange={() => setRequestType(key)}
                        className="accent-[#10B981]"
                      />
                      <span>{m.options[key]}</span>
                    </label>
                  )
                })}
              </div>
            </fieldset>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="space-y-1">
                <label
                  htmlFor="m-name"
                  className="block text-xs text-ink-muted"
                >
                  {m.name}
                </label>
                <input
                  id="m-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 bg-obsidian border border-white/15 rounded-sm text-sm text-ink focus:border-emerald-accent focus:outline-none"
                />
                {errors.name && (
                  <p className="text-xs text-amber-alert">{errors.name}</p>
                )}
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="m-email"
                  className="block text-xs text-ink-muted"
                >
                  {m.email}
                </label>
                <input
                  id="m-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 bg-obsidian border border-white/15 rounded-sm text-sm text-ink focus:border-emerald-accent focus:outline-none"
                />
                {errors.email && (
                  <p className="text-xs text-amber-alert">{errors.email}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="space-y-1">
                <label
                  htmlFor="m-phone"
                  className="block text-xs text-ink-muted"
                >
                  {m.phone}
                </label>
                <input
                  id="m-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3 py-2 bg-obsidian border border-white/15 rounded-sm text-sm text-ink focus:border-emerald-accent focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="m-loc"
                  className="block text-xs text-ink-muted"
                >
                  {m.location}
                </label>
                <input
                  id="m-loc"
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-3 py-2 bg-obsidian border border-white/15 rounded-sm text-sm text-ink focus:border-emerald-accent focus:outline-none"
                />
              </div>
            </div>

            {showQuantity && (
              <div className="max-w-[140px] space-y-1">
                <label
                  htmlFor="m-qty"
                  className="block text-xs text-ink-muted"
                >
                  {m.quantity}
                </label>
                <input
                  id="m-qty"
                  type="number"
                  min="1"
                  step="1"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="w-full px-3 py-2 bg-obsidian border border-white/15 rounded-sm text-sm tabular-mono text-ink focus:border-emerald-accent focus:outline-none"
                />
                {errors.quantity && (
                  <p className="text-xs text-amber-alert">{errors.quantity}</p>
                )}
              </div>
            )}

            <div className="space-y-1">
              <label htmlFor="m-msg" className="block text-xs text-ink-muted">
                {m.message}
              </label>
              <textarea
                id="m-msg"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-3 py-2 bg-obsidian border border-white/15 rounded-sm text-sm text-ink focus:border-emerald-accent focus:outline-none resize-y"
              />
              {errors.message && (
                <p className="text-xs text-amber-alert">{errors.message}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-emerald-accent text-obsidian text-xs font-semibold uppercase tracking-wider rounded-sm hover:bg-emerald-bright transition-colors cursor-pointer"
            >
              {m.submit}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
