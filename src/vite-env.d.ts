/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_UTM_ACTIVE_CONTENT: string
  readonly VITE_COOKIE_POLICY_LINK: string
  readonly VITE_PERSONAL_DATA_POLICY_LINK: string
  readonly VITE_PUBLIC_OFFER_LINK: string
  readonly VITE_LEGAL_INN: string
  readonly VITE_LEGAL_ADDRESS_RU: string
  readonly VITE_LEGAL_ADDRESS_EN: string
  readonly VITE_CONTACT_EMAIL: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
