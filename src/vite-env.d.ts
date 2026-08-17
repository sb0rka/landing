/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_UTM_ACTIVE_CONTENT: string
  readonly VITE_LEGAL_PRIVACY_URL: string
  readonly VITE_LEGAL_COOKIE_URL: string
  readonly VITE_LEGAL_TERMS_URL: string
  readonly VITE_LEGAL_OFFER_URL: string
  readonly VITE_LEGAL_INN: string
  readonly VITE_LEGAL_ADDRESS_RU: string
  readonly VITE_LEGAL_ADDRESS_EN: string
  readonly VITE_LEGAL_EMAIL: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
