/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_LEGAL_PRIVACY_URL: string
  readonly VITE_LEGAL_COOKIE_URL: string
  readonly VITE_LEGAL_TERMS_URL: string
  readonly VITE_LEGAL_OFFER_URL: string
  readonly VITE_LEGAL_ENTITY: string
  readonly VITE_LEGAL_INN: string
  readonly VITE_LEGAL_EMAIL: string
  readonly VITE_SECTION_PRICE_HIDE: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
