export const ENV = {
  LEGAL: {
    privacyUrl: import.meta.env.VITE_LEGAL_PRIVACY_URL || "#",
    cookieUrl: import.meta.env.VITE_LEGAL_COOKIE_URL || "#",
    termsUrl: import.meta.env.VITE_LEGAL_TERMS_URL || "#",
    offerUrl: import.meta.env.VITE_LEGAL_OFFER_URL || "#",
    entity: import.meta.env.VITE_LEGAL_ENTITY || "Sb0rka Cloud",
    inn: import.meta.env.VITE_LEGAL_INN || "",
    email: import.meta.env.VITE_LEGAL_EMAIL || "contact@sb0rka.ru",
  },
} as const
