import { useTranslation } from 'react-i18next'

import { languageStorageKey, type SupportedLanguage } from '../../lib/i18n'
import styles from './LanguageSwitcher.module.css'

function alternateLanguage(current: SupportedLanguage): SupportedLanguage {
  return current === 'ru' ? 'en' : 'ru'
}

function getCurrentLanguage(resolved: string | undefined): SupportedLanguage {
  return resolved === 'en' ? 'en' : 'ru'
}

export function LanguageSwitcher() {
  const { i18n, t } = useTranslation()
  const currentLanguage = getCurrentLanguage(i18n.resolvedLanguage ?? i18n.language)
  const nextLanguage = alternateLanguage(currentLanguage)

  function handleToggle() {
    window.localStorage.setItem(languageStorageKey, nextLanguage)
    void i18n.changeLanguage(nextLanguage)
  }

  return (
    <button
      type="button"
      className={styles.switcher}
      onClick={handleToggle}
      aria-label={
        nextLanguage === 'en' ? t('language.switchToEn') : t('language.switchToRu')
      }
      title={`${t('language.label')}: ${t(`language.${nextLanguage}`)}`}
    >
      {currentLanguage.toUpperCase()}
    </button>
  )
}
