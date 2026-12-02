const cookiePolicyLink = import.meta.env.VITE_COOKIE_POLICY_LINK
const personalDataPolicyLink = import.meta.env.VITE_PERSONAL_DATA_POLICY_LINK
const publicOfferLink = import.meta.env.VITE_PUBLIC_OFFER_LINK

export const ENV = {
  UTM: {
    activeContent: import.meta.env.VITE_UTM_ACTIVE_CONTENT,
  },
  LEGAL: {
    cookiePolicyLink,
    personalDataPolicyLink,
    publicOfferLink,
    hasDocuments: Boolean(
      cookiePolicyLink || personalDataPolicyLink || publicOfferLink,
    ),
    inn: import.meta.env.VITE_LEGAL_INN,
    address: {
      ru: import.meta.env.VITE_LEGAL_ADDRESS_RU,
      en: import.meta.env.VITE_LEGAL_ADDRESS_EN,
    },
    email: import.meta.env.VITE_CONTACT_EMAIL,
  },
} as const
