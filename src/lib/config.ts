const privacyUrl = import.meta.env.VITE_LEGAL_PRIVACY_URL
const cookieUrl = import.meta.env.VITE_LEGAL_COOKIE_URL
const termsUrl = import.meta.env.VITE_LEGAL_TERMS_URL
const offerUrl = import.meta.env.VITE_LEGAL_OFFER_URL

export const ENV = {
  UTM: {
    activeContent: import.meta.env.VITE_UTM_ACTIVE_CONTENT,
  },
  LEGAL: {
    privacyUrl,
    cookieUrl,
    termsUrl,
    offerUrl,
    hasDocuments: Boolean(privacyUrl || cookieUrl || termsUrl || offerUrl),
    inn: import.meta.env.VITE_LEGAL_INN,
    address: {
      ru: import.meta.env.VITE_LEGAL_ADDRESS_RU,
      en: import.meta.env.VITE_LEGAL_ADDRESS_EN,
    },
    email: import.meta.env.VITE_LEGAL_EMAIL,
  },
} as const
