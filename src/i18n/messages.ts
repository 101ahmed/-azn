import type { Category } from '../data/offers'
import type { Locale } from './types'

type Msg = {
  [K: string]: string | ((p: { status: number }) => string)
} & {
  err_http: (p: { status: number }) => string
}

const ar: Msg = {
  appEyebrow: 'تخفيضات وعروض',
  appTitle: 'عروض في فرنسا',
  appLede:
    'اختر الإقليم ثم المدينة. يمكن جلب عروض إضافية من رابط JSON (راجع VITE_OFFERS_URL). لا توجد خدمة رسمية واحدة تغطي «كل» عروض «كل» المدن — غالباً تحتاج خادماًك أو شراكات.',
  loadBanner: 'جاري جلب العروض من الرابط…',
  labelRegion: 'الإقليم',
  labelCity: 'المدينة',
  regionAria: 'تصفية حسب الإقليم',
  cityAria: 'تصفية حسب المدينة',
  allCities: 'كل المدن',
  allCitiesInRegion: 'كل المدن في الإقليم',
  searchHidden: 'بحث',
  searchPlaceholder:
    'ابحث باسم المتجر، المدينة، الإقليم، أو العنوان…',
  categoryGroup: 'التصنيف',
  countOne: 'عرض واحد',
  countMany: '{{n}} عروض',
  visitSite: 'زيارة الموقع',
  validUntil: 'صالح حتى:',
  emptyResults:
    'لا توجد نتائج. جرّب إقليماً أو مدينة أخرى، أو «الكل» في أعلى القوائم.',
  footer:
    'البيانات أعلاه للعرض فقط. تحقق دائماً من الشروط والمواعيد على موقع المتجر في فرنسا.',
  err_empty_replace: 'قائمة العروض من الرابط فارغة؛ عُرضت العروض المحلية الافتراضية.',
  err_network: 'تعذّر الاتصال. تحقق من الرابط ومن سياسة CORS.',
  err_http: (p) => `خطأ HTTP ${p.status}`,
  langLabel: 'اللغة',
  htmlDescription: 'عروض وتخفيضات في فرنسا',
  cat_all: 'الكل',
  cat_fashion: 'موضة',
  cat_travel: 'سفر',
  cat_food: 'مطاعم',
  cat_tech: 'إلكترونيات',
  cat_grocery: 'بقالة',
}

const fr: Msg = {
  appEyebrow: 'Promos et réductions',
  appTitle: 'Offres en France',
  appLede:
    'Filtrez par région et ville. Des offres supplémentaires peuvent être chargées via une URL JSON (voir VITE_OFFERS_URL). Il n’existe pas de service public unique couvrant toutes les offres — souvent, il faut votre propre back-end ou des partenariats.',
  loadBanner: 'Chargement des offres depuis l’URL…',
  labelRegion: 'Région',
  labelCity: 'Ville',
  regionAria: 'Filtrer par région',
  cityAria: 'Filtrer par ville',
  allCities: 'Toutes les villes',
  allCitiesInRegion: 'Toutes les villes de la région',
  searchHidden: 'Recherche',
  searchPlaceholder: 'Rechercher par enseigne, ville, région, titre…',
  categoryGroup: 'Catégorie',
  countOne: '1 offre',
  countMany: '{{n}} offres',
  visitSite: 'Visiter le site',
  validUntil: 'Valable jusqu’au',
  emptyResults:
    'Aucun résultat. Essayez une autre région ou ville, ou «Toutes» en haut.',
  footer:
    'Données indicatives. Vérifiez toujours conditions et dates sur le site du marchand.',
  err_empty_replace: 'La liste distante est vide — affichage des offres par défaut.',
  err_network: 'Connexion impossible. Vérifiez l’URL et la politique CORS.',
  err_http: (p) => `Erreur HTTP ${p.status}`,
  langLabel: 'Langue',
  htmlDescription: 'Offres et promotions en France',
  cat_all: 'Tout',
  cat_fashion: 'Mode',
  cat_travel: 'Voyage',
  cat_food: 'Restauration',
  cat_tech: 'High-tech',
  cat_grocery: 'Courses',
}

const en: Msg = {
  appEyebrow: 'Deals and discounts',
  appTitle: 'Offers in France',
  appLede:
    'Filter by region and city. You can load extra offers from a JSON URL (see VITE_OFFERS_URL). There is no single public API for every offer in every city — you will usually need your own backend or partnerships.',
  loadBanner: 'Loading offers from URL…',
  labelRegion: 'Region',
  labelCity: 'City',
  regionAria: 'Filter by region',
  cityAria: 'Filter by city',
  allCities: 'All cities',
  allCitiesInRegion: 'All cities in region',
  searchHidden: 'Search',
  searchPlaceholder: 'Search by store, city, region, or title…',
  categoryGroup: 'Category',
  countOne: '1 offer',
  countMany: '{{n}} offers',
  visitSite: 'Visit site',
  validUntil: 'Valid until',
  emptyResults:
    'No results. Try another region or city, or set filters to “All”.',
  footer:
    'Indicative data only. Always confirm terms and dates on the retailer’s website.',
  err_empty_replace: 'The remote list was empty — showing default local offers.',
  err_network: 'Could not connect. Check the URL and CORS policy.',
  err_http: (p) => `HTTP error ${p.status}`,
  langLabel: 'Language',
  htmlDescription: 'Offers and discounts in France',
  cat_all: 'All',
  cat_fashion: 'Fashion',
  cat_travel: 'Travel',
  cat_food: 'Food',
  cat_tech: 'Electronics',
  cat_grocery: 'Groceries',
}

const byLocale: Record<Locale, Msg> = { ar, fr, en }

type TKey = keyof typeof ar

export function createT(locale: Locale) {
  const table = byLocale[locale] as typeof ar
  return function t(
    key: TKey,
    params?: { n?: number; status?: number },
  ): string {
    const v = table[key] as
      | string
      | ((p: { status: number }) => string)
    if (typeof v === 'function') {
      return v({ status: params?.status ?? 0 })
    }
    let s = v
    if (params?.n !== undefined) s = s.replace('{{n}}', String(params.n))
    return s
  }
}

export function pageTitle(locale: Locale): string {
  if (locale === 'ar') return 'عروض فرنسا'
  if (locale === 'fr') return 'Offres en France'
  return 'Offers in France'
}

export function documentDescription(locale: Locale): string {
  const v = byLocale[locale].htmlDescription
  return typeof v === 'string' ? v : ''
}

const categoryKeys: Record<Category, keyof typeof ar> = {
  all: 'cat_all',
  fashion: 'cat_fashion',
  travel: 'cat_travel',
  food: 'cat_food',
  tech: 'cat_tech',
  grocery: 'cat_grocery',
}

export function categoryLabelKey(c: Category): keyof typeof ar {
  return categoryKeys[c]
}
