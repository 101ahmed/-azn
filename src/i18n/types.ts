export type Locale = 'ar' | 'fr' | 'en'

export const LOCALES: { id: Locale; nativeName: string }[] = [
  { id: 'ar', nativeName: 'العربية' },
  { id: 'fr', nativeName: 'Français' },
  { id: 'en', nativeName: 'English' },
]

export const STORAGE_KEY = 'france-offers-locale'

export function isLocale(x: string): x is Locale {
  return x === 'ar' || x === 'fr' || x === 'en'
}

export function readStoredLocale(): Locale | null {
  if (typeof localStorage === 'undefined') return null
  const raw = localStorage.getItem(STORAGE_KEY)
  return raw && isLocale(raw) ? raw : null
}
