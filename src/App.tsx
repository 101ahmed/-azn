import { useEffect, useMemo, useState } from 'react'
import {
  getOffersSourceConfig,
  loadOfferList,
  type LoadError,
} from './data/fetchOffers'
import {
  CATEGORY_ORDER,
  citiesForRegion,
  OFFERS,
  REGIONS,
  type Category,
  type Offer,
} from './data/offers'
import { categoryLabelKey, createT } from './i18n/messages'
import { cityName, regionName } from './i18n/geo'
import { I18nProvider, LOCALES, useI18n } from './i18n/I18nProvider'
import { offerText } from './i18n/offerI18n'
import type { Locale } from './i18n/types'
import './App.css'

type Translate = ReturnType<typeof createT>

function loadErrorMessage(err: LoadError, t: Translate): string {
  if (err.code === 'http') return t('err_http', { status: err.status })
  if (err.code === 'empty_replace') return t('err_empty_replace')
  return t('err_network')
}

function AppShell() {
  const { t, locale, setLocale, formatOfferDate } = useI18n()
  const [offers, setOffers] = useState<Offer[]>(() => [...OFFERS])
  const [loadState, setLoadState] = useState<'idle' | 'loading' | 'done'>('idle')
  const [fetchError, setFetchError] = useState<LoadError | null>(null)

  const [category, setCategory] = useState<Category>('all')
  const [query, setQuery] = useState('')
  const [region, setRegion] = useState<string>('all')
  const [city, setCity] = useState<string>('all')

  useEffect(() => {
    const { url, mode } = getOffersSourceConfig()
    if (!url) {
      setLoadState('done')
      return
    }
    let cancel = false
    setLoadState('loading')
    setFetchError(null)
    void loadOfferList([...OFFERS], url, mode).then(
      ({ offers: next, error }) => {
        if (cancel) return
        setOffers(next)
        setFetchError(error)
        setLoadState('done')
      },
    )
    return () => {
      cancel = true
    }
  }, [])

  const availableCities = useMemo(
    () => citiesForRegion(region),
    [region],
  )

  useEffect(() => {
    if (region === 'all' || city === 'all') return
    const stillValid = availableCities.some((c) => c.id === city)
    if (!stillValid) setCity('all')
  }, [region, city, availableCities])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return offers.filter((o) => {
      if (category !== 'all' && o.category !== category) return false
      if (region !== 'all' && o.regionId !== region) return false
      if (city !== 'all' && o.cityId !== city) return false
      if (!q) return true
      const { title, details } = offerText(o, locale)
      const blob = [
        title,
        details,
        o.store,
        cityName(o.cityId, locale),
        regionName(o.regionId, locale),
      ]
        .join(' ')
        .toLowerCase()
      return blob.includes(q)
    })
  }, [offers, category, query, region, city, locale])

  const countLine =
    filtered.length === 1
      ? t('countOne')
      : t('countMany', { n: filtered.length })

  return (
    <div className="app">
      <div className="header-row">
        <header className="header header--grow">
          <p className="eyebrow">{t('appEyebrow')}</p>
          <h1>{t('appTitle')}</h1>
          <p className="lede">{t('appLede')}</p>
        </header>
        <label className="field field--lang">
          <span className="field__label">{t('langLabel')}</span>
          <select
            className="select"
            value={locale}
            onChange={(e) => {
              const v = e.target.value
              if (v === 'ar' || v === 'fr' || v === 'en') setLocale(v)
            }}
            aria-label={t('langLabel')}
          >
            {LOCALES.map((L: { id: Locale; nativeName: string }) => (
              <option key={L.id} value={L.id}>
                {L.nativeName}
              </option>
            ))}
          </select>
        </label>
      </div>

      {loadState === 'loading' && (
        <p className="load-banner" role="status" aria-live="polite">
          {t('loadBanner')}
        </p>
      )}
      {fetchError && (
        <p className="err-banner" role="alert">
          {loadErrorMessage(fetchError, t)}
        </p>
      )}

      <div className="controls">
        <div className="filters-row">
          <label className="field">
            <span className="field__label">{t('labelRegion')}</span>
            <select
              className="select"
              value={region}
              onChange={(e) => {
                setRegion(e.target.value)
                setCity('all')
              }}
              aria-label={t('regionAria')}
            >
              {REGIONS.map((r) => (
                <option key={r.id} value={r.id}>
                  {regionName(r.id, locale)}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span className="field__label">{t('labelCity')}</span>
            <select
              className="select"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              aria-label={t('cityAria')}
            >
              <option value="all">
                {region === 'all' ? t('allCities') : t('allCitiesInRegion')}
              </option>
              {availableCities.map((c) => (
                <option key={c.id} value={c.id}>
                  {cityName(c.id, locale)}
                </option>
              ))}
            </select>
          </label>
        </div>
        <label className="search-wrap">
          <span className="visually-hidden">{t('searchHidden')}</span>
          <input
            className="search"
            type="search"
            placeholder={t('searchPlaceholder')}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoComplete="off"
          />
        </label>
        <div className="chips" role="group" aria-label={t('categoryGroup')}>
          {CATEGORY_ORDER.map((c) => (
            <button
              key={c}
              type="button"
              className={`chip${category === c ? ' chip--on' : ''}`}
              onClick={() => setCategory(c)}
            >
              {t(categoryLabelKey(c))}
            </button>
          ))}
        </div>
      </div>

      <p className="count" aria-live="polite">
        {countLine}
      </p>

      <ul className="grid">
        {filtered.map((o) => {
          const { title, details } = offerText(o, locale)
          return (
            <li key={o.id} className="card">
              <div className="card__top">
                <span className="badge">−{o.discountPercent}%</span>
                <span className="store">{o.store}</span>
              </div>
              <h2 className="card__title">{title}</h2>
              <p className="card__loc">
                <span className="card__place">{cityName(o.cityId, locale)}</span>
                <span className="card__sep" aria-hidden="true">
                  ·
                </span>
                <span className="card__region">
                  {regionName(o.regionId, locale)}
                </span>
              </p>
              <p className="card__details">{details}</p>
              <p className="card__date">
                {t('validUntil')} {formatOfferDate(o.validUntil)}
              </p>
              <a
                className="card__link"
                href={o.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t('visitSite')}
              </a>
            </li>
          )
        })}
      </ul>

      {filtered.length === 0 && loadState === 'done' && (
        <p className="empty">{t('emptyResults')}</p>
      )}

      <footer className="footer">
        <p>{t('footer')}</p>
      </footer>
    </div>
  )
}

export default function App() {
  return (
    <I18nProvider>
      <AppShell />
    </I18nProvider>
  )
}
