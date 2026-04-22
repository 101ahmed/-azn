import type { Offer } from './offers'

const CATEGORIES: ReadonlySet<string> = new Set([
  'fashion',
  'travel',
  'food',
  'tech',
  'grocery',
])

function toArray(x: unknown): unknown[] {
  if (Array.isArray(x)) return x
  if (x && typeof x === 'object' && 'offers' in x) {
    const o = (x as { offers?: unknown }).offers
    if (Array.isArray(o)) return o
  }
  if (x && typeof x === 'object' && 'data' in x) {
    const d = (x as { data?: unknown }).data
    if (Array.isArray(d)) return d
  }
  return []
}

function itemOk(o: unknown): o is Offer {
  if (!o || typeof o !== 'object') return false
  const r = o as Record<string, unknown>
  return (
    typeof r.id === 'string' &&
    r.id.length > 0 &&
    typeof r.title === 'string' &&
    typeof r.store === 'string' &&
    typeof r.regionId === 'string' &&
    typeof r.cityId === 'string' &&
    typeof r.discountPercent === 'number' &&
    Number.isFinite(r.discountPercent) &&
    typeof r.validUntil === 'string' &&
    typeof r.category === 'string' &&
    CATEGORIES.has(r.category) &&
    typeof r.details === 'string' &&
    typeof r.sourceUrl === 'string'
  )
}

export function parseOffersJson(body: unknown): Offer[] {
  return toArray(body).filter(itemOk) as Offer[]
}

function mergeById(base: Offer[], next: Offer[]): Offer[] {
  const m = new Map<string, Offer>()
  for (const o of base) m.set(o.id, o)
  for (const o of next) m.set(o.id, o)
  return [...m.values()]
}

export type OffersMode = 'append' | 'replace'

export type LoadError =
  | { code: 'empty_replace' }
  | { code: 'network' }
  | { code: 'http'; status: number }

export async function loadOfferList(
  base: Offer[],
  url: string,
  mode: OffersMode,
): Promise<{ offers: Offer[]; error: LoadError | null }> {
  try {
    const res = await fetch(url, {
      headers: { Accept: 'application/json' },
    })
    if (!res.ok) {
      return {
        offers: base,
        error: { code: 'http', status: res.status },
      }
    }
    const body: unknown = await res.json()
    const parsed = parseOffersJson(body)
    if (mode === 'replace') {
      if (parsed.length === 0) {
        return {
          offers: base,
          error: { code: 'empty_replace' },
        }
      }
      return { offers: parsed, error: null }
    }
    return { offers: mergeById(base, parsed), error: null }
  } catch {
    return { offers: base, error: { code: 'network' } }
  }
}

export function getOffersSourceConfig(): {
  url: string | undefined
  mode: OffersMode
} {
  const url = import.meta.env.VITE_OFFERS_URL?.trim() || undefined
  const mode: OffersMode =
    import.meta.env.VITE_OFFERS_MODE === 'replace' ? 'replace' : 'append'
  return { url, mode }
}
