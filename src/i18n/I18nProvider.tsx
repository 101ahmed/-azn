import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { createT, documentDescription, pageTitle } from './messages'
import type { Locale } from './types'
import { LOCALES, STORAGE_KEY, readStoredLocale } from './types'

type T = ReturnType<typeof createT>

type I18nValue = {
  locale: Locale
  setLocale: (l: Locale) => void
  t: T
  formatOfferDate: (iso: string) => string
}

const I18nContext = createContext<I18nValue | null>(null)

const dateLocale = (l: Locale): string => {
  if (l === 'ar') return 'ar'
  if (l === 'fr') return 'fr-FR'
  return 'en-GB'
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(
    () => readStoredLocale() ?? 'ar',
  )

  const t = useMemo(() => createT(locale), [locale])

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l)
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, l)
    }
  }, [])

  const formatOfferDate = useCallback(
    (iso: string) =>
      new Date(iso + 'T12:00:00').toLocaleDateString(dateLocale(locale), {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
    [locale],
  )

  useEffect(() => {
    const root = document.documentElement
    if (locale === 'ar') {
      root.lang = 'ar'
      root.dir = 'rtl'
    } else if (locale === 'fr') {
      root.lang = 'fr'
      root.dir = 'ltr'
    } else {
      root.lang = 'en'
      root.dir = 'ltr'
    }
    document.title = pageTitle(locale)
    const meta = document.querySelector('meta[name="description"]')
    if (meta) meta.setAttribute('content', documentDescription(locale))
  }, [locale])

  const value = useMemo(
    () => ({ locale, setLocale, t, formatOfferDate }),
    [locale, setLocale, t, formatOfferDate],
  )

  return (
    <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
  )
}

export function useI18n(): I18nValue {
  const v = useContext(I18nContext)
  if (!v) throw new Error('useI18n must be used within I18nProvider')
  return v
}

export { LOCALES }
