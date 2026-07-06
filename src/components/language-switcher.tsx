import { languageStorageKey, type SupportedLanguage } from "@/lib/i18n"
import { useTranslation } from "react-i18next"
import { Button } from "./ui/button"

function getCurrentLanguage(resolved: string | undefined): SupportedLanguage {
  return resolved === "en" ? "en" : "ru"
}

function alternateLanguage(current: SupportedLanguage): SupportedLanguage {
  return current === "ru" ? "en" : "ru"
}

export function LanguageSwitcher() {
  const { i18n, t } = useTranslation()
  const currentLanguage = getCurrentLanguage(
    i18n.resolvedLanguage ?? i18n.language,
  )
  const nextLanguage = alternateLanguage(currentLanguage)

  function handleToggle() {
    localStorage.setItem(languageStorageKey, nextLanguage)
    i18n.changeLanguage(nextLanguage)
  }

  return (
    <Button
      variant="ghost"
      className="aspect-square rounded-full"
      onClick={handleToggle}
      aria-label={t("a11y.toggleLanguage")}
      title={t("language.toggle")}
    >
      {currentLanguage.toUpperCase()}
    </Button>
  )
}
