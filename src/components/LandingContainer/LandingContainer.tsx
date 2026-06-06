import { useTranslation } from 'react-i18next'

import logo from '../../assets/logo.png'
import themeGearIcon from '../../assets/theme-gear-icon.png'
import { LanguageSwitcher } from '../LanguageSwitcher/LanguageSwitcher'
import styles from './LandingContainer.module.css'

type LandingContainerProps = {
  onToggleTheme: () => void
  theme: 'light' | 'dark'
}

export function LandingContainer({ onToggleTheme, theme }: LandingContainerProps) {
  const { t } = useTranslation()

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.topRow}>
          <img src={logo} alt="logo" className={styles.logo} />
          <div className={styles.topRowControls}>
            <a
              href="https://console.sb0rka.ru"
              className={styles.consoleLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t('home.console')}
            </a>
            <LanguageSwitcher />
            <button
              type="button"
              className={styles.themeToggle}
              onClick={onToggleTheme}
              aria-label={t('a11y.toggleTheme')}
              aria-pressed={theme === 'dark'}
            >
              <img src={themeGearIcon} alt="" className={styles.themeToggleIcon} />
            </button>
          </div>
        </div>
        <p className={styles.tagline}>{t('home.subtitle')}</p>
      </div>
    </div>
  )
}
