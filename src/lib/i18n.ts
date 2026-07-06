import i18n from "i18next"
import { initReactI18next } from "react-i18next"

import en from "@/locales/en.json"
import ru from "@/locales/ru.json"

export const languageStorageKey = "sb0rka.landing.language"

export type SupportedLanguage = "ru" | "en"

const supportedLanguages: SupportedLanguage[] = ["ru", "en"]

function isSupportedLanguage(
  value: string | null | undefined,
): value is SupportedLanguage {
  return value === "ru" || value === "en"
}

function languageTagToSupported(tag: string): SupportedLanguage | null {
  const base = tag.toLowerCase().split("-")[0]
  if (base === "en" || base === "ru") {
    return base
  }
  return null
}

export function getSystemLanguage(): SupportedLanguage {
  const tags = [
    ...(typeof navigator !== "undefined" && navigator.languages?.length
      ? navigator.languages
      : []),
    typeof navigator !== "undefined" ? navigator.language : "",
  ].filter((tag): tag is string => Boolean(tag))

  for (const tag of tags) {
    const match = languageTagToSupported(tag)
    if (match) {
      return match
    }
  }
  return "en"
}

export function getResolvedLanguage(): SupportedLanguage {
  try {
    const stored = window.localStorage.getItem(languageStorageKey)
    if (isSupportedLanguage(stored)) {
      return stored
    }
  } catch {
    /* ignore */
  }
  return getSystemLanguage()
}

void i18n.use(initReactI18next).init({
  resources: {
    ru: { translation: ru },
    en: { translation: en },
  },
  lng: getResolvedLanguage(),
  fallbackLng: "ru",
  supportedLngs: supportedLanguages,
  interpolation: {
    escapeValue: false,
  },
})

i18n.on("languageChanged", (lng) => {
  if (isSupportedLanguage(lng)) {
    document.documentElement.lang = lng
  }
})

document.documentElement.lang = getResolvedLanguage()

export default i18n
