/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** رابط JSON للعروض (مثل /offers.json أو https://...). اتركها فارغة لاستخدام العروض البرمجية فقط. */
  readonly VITE_OFFERS_URL?: string
  /** append: دمج مع العروض الافتراضية | replace: استبدال كامل عند نجاح الجلب */
  readonly VITE_OFFERS_MODE?: 'append' | 'replace'
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
