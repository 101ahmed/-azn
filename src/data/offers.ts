export type Category =
  | 'all'
  | 'fashion'
  | 'travel'
  | 'food'
  | 'tech'
  | 'grocery'

/** معرّفات الأقاليم — التسميات في i18n/geo.ts */
export const REGIONS: { id: string }[] = [
  { id: 'all' },
  { id: 'idf' },
  { id: 'auvergne-rhone-alpes' },
  { id: 'paca' },
  { id: 'occitanie' },
  { id: 'pays-de-la-loire' },
  { id: 'hauts-de-france' },
  { id: 'normandie' },
  { id: 'bretagne' },
  { id: 'centre' },
  { id: 'bourgogne' },
  { id: 'grand-est' },
  { id: 'nouvelle-aquitaine' },
  { id: 'corse' },
]

export interface CityEntry {
  id: string
  regionId: string
}

export const CITIES: CityEntry[] = [
  { id: 'paris', regionId: 'idf' },
  { id: 'cdg', regionId: 'idf' },
  { id: 'lyon', regionId: 'auvergne-rhone-alpes' },
  { id: 'marseille', regionId: 'paca' },
  { id: 'toulouse', regionId: 'occitanie' },
  { id: 'nantes', regionId: 'pays-de-la-loire' },
  { id: 'lille', regionId: 'hauts-de-france' },
  { id: 'bordeaux', regionId: 'nouvelle-aquitaine' },
  { id: 'strasbourg', regionId: 'grand-est' },
  { id: 'nice', regionId: 'paca' },
  { id: 'rennes', regionId: 'bretagne' },
  { id: 'rouen', regionId: 'normandie' },
  { id: 'clermont', regionId: 'auvergne-rhone-alpes' },
  { id: 'montpellier', regionId: 'occitanie' },
]

export function citiesForRegion(regionId: string): CityEntry[] {
  if (regionId === 'all') return CITIES
  return CITIES.filter((c) => c.regionId === regionId)
}

export interface Offer {
  id: string
  title: string
  store: string
  regionId: string
  cityId: string
  discountPercent: number
  validUntil: string
  category: Exclude<Category, 'all'>
  details: string
  sourceUrl: string
}

export const CATEGORY_ORDER: Category[] = [
  'all',
  'fashion',
  'travel',
  'food',
  'tech',
  'grocery',
]

export const OFFERS: Offer[] = [
  {
    id: '1',
    title: 'تخفيضات نهاية الموسم — أزياء وديكور',
    store: 'La Redoute',
    regionId: 'idf',
    cityId: 'paris',
    discountPercent: 40,
    validUntil: '2026-02-10',
    category: 'fashion',
    details: 'خصم حتى 40% على التشكيلة الموسمية مع توصيل داخل فرنسا.',
    sourceUrl: 'https://www.laredoute.fr/',
  },
  {
    id: '2',
    title: 'باقات سفر — وجهات أوروبا',
    store: 'Air France',
    regionId: 'idf',
    cityId: 'cdg',
    discountPercent: 15,
    validUntil: '2026-05-30',
    category: 'travel',
    details: 'خصم على رحلات محددة عند الحجز المبكر من فرنسا.',
    sourceUrl: 'https://wwws.airfrance.fr/',
  },
  {
    id: '3',
    title: 'أجهزة منزلية وصوت',
    store: 'Darty',
    regionId: 'auvergne-rhone-alpes',
    cityId: 'lyon',
    discountPercent: 25,
    validUntil: '2026-03-20',
    category: 'tech',
    details: 'تخفيضات على اختيار من التلفزيونات والشبكة المنزلية.',
    sourceUrl: 'https://www.darty.com/',
  },
  {
    id: '4',
    title: 'سلة أسبوعية — فواكه وخضار',
    store: 'Carrefour',
    regionId: 'paca',
    cityId: 'marseille',
    discountPercent: 20,
    validUntil: '2026-01-25',
    category: 'grocery',
    details: 'عروض على المنتجات العضوية وعلامة الدار في المتجر.',
    sourceUrl: 'https://www.carrefour.fr/',
  },
  {
    id: '5',
    title: 'كتب وإكسسوارات تقنية',
    store: 'Fnac',
    regionId: 'occitanie',
    cityId: 'toulouse',
    discountPercent: 10,
    validUntil: '2026-04-15',
    category: 'tech',
    details: 'تخفيضات للأعضاء على الإصدارات المختارة.',
    sourceUrl: 'https://www.fnac.com/',
  },
  {
    id: '6',
    title: 'وجبات ومعجنات',
    store: 'Paul',
    regionId: 'pays-de-la-loire',
    cityId: 'nantes',
    discountPercent: 12,
    validUntil: '2026-02-28',
    category: 'food',
    details: 'عرض عند الاشتراك في النشرة في الفروع المشاركة.',
    sourceUrl: 'https://www.paul-boulangerie.fr/',
  },
]
