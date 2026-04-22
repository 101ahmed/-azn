import type { Offer } from '../data/offers'
import type { Locale } from './types'

/** ترجمات لعروض العينة — العربية في البيانات الأصلية في offers.ts */
const BUNDLE: Record<
  string,
  Partial<Record<Locale, { title: string; details: string }>>
> = {
  '1': {
    fr: {
      title: 'Fin de saison — mode et déco',
      details:
        "Jusqu'à −40% sur la sélection, livraison en France sur l'offre.",
    },
    en: {
      title: 'End of season — fashion & home',
      details: 'Up to 40% off selected lines; delivery in France may apply.',
    },
  },
  '2': {
    fr: {
      title: 'Vols — destinations Europe',
      details:
        "Réductions sur des lignes au départ de France, réservation à l’avance.",
    },
    en: {
      title: 'Flights — European destinations',
      details: 'Discounts on select routes from France with early booking.',
    },
  },
  '3': {
    fr: {
      title: 'Électroménager & audio',
      details: 'Remises sur une sélection TV, son et maison connectée.',
    },
    en: {
      title: 'Home appliances & sound',
      details: 'Discounts on a selection of TVs, audio, and smart home kit.',
    },
  },
  '4': {
    fr: {
      title: "Panier de la semaine — fruits & légumes",
      details: "Promo sur le bio et les marques distributeur en magasin.",
    },
    en: {
      title: 'Weekly basket — fruit & veg',
      details: 'Deals on organic lines and private-label products in store.',
    },
  },
  '5': {
    fr: {
      title: 'Livres & accessoires high-tech',
      details: 'Avantages membres sur une sélection d’éditions et produits.',
    },
    en: {
      title: 'Books & tech accessories',
      details: 'Member deals on a selection of titles and products.',
    },
  },
  '6': {
    fr: {
      title: 'Boulangerie & snacking',
      details: "Offre liée à l’inscription à la newsletter dans les points de vente participants.",
    },
    en: {
      title: 'Bakery & snacking',
      details: 'Offer when subscribing to the newsletter at participating locations.',
    },
  },
  'remote-sample-lille': {
    fr: {
      title: 'Exemple JSON — Lille (démo)',
      details: 'Cette offre vient de public/offers.json si VITE_OFFERS_URL est actif. Remplacez par vos propres données.',
    },
    en: {
      title: 'JSON sample — Lille (demo)',
      details:
        'This line loads from public/offers.json when VITE_OFFERS_URL is set. Replace with your data.',
    },
  },
}

export function offerText(o: Offer, locale: Locale): { title: string; details: string } {
  if (locale === 'ar') {
    return { title: o.title, details: o.details }
  }
  const t = BUNDLE[o.id]?.[locale]
  if (t) return t
  return { title: o.title, details: o.details }
}
