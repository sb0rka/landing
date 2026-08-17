const privacyUrl = import.meta.env.VITE_LEGAL_PRIVACY_URL
const cookieUrl = import.meta.env.VITE_LEGAL_COOKIE_URL
const termsUrl = import.meta.env.VITE_LEGAL_TERMS_URL
const offerUrl = import.meta.env.VITE_LEGAL_OFFER_URL

export const ENV = {
  LEGAL: {
    privacyUrl,
    cookieUrl,
    termsUrl,
    offerUrl,
    hasDocuments: Boolean(privacyUrl || cookieUrl || termsUrl || offerUrl),
    entity: import.meta.env.VITE_LEGAL_ENTITY,
    inn: import.meta.env.VITE_LEGAL_INN,
    address: import.meta.env.VITE_LEGAL_ADDRESS,
    email: import.meta.env.VITE_LEGAL_EMAIL,
  },
} as const
