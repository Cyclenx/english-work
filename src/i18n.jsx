import { createContext, useContext, useEffect, useState } from 'react'
import { en } from './locales/en'
import { bm } from './locales/bm'

const DICTS = { en, bm }
const I18nContext = createContext(null)

export function I18nProvider({ children }) {
  const [lang, setLang] = useState('en')
  const t = DICTS[lang]

  useEffect(() => {
    document.documentElement.lang = t.meta.lang
    document.title = t.meta.title
  }, [t])

  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) {
    throw new Error('useI18n must be used within I18nProvider')
  }
  return ctx
}
