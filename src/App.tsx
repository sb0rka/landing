import { useCallback, useEffect, useState } from 'react'
import { LandingContainer } from './components/LandingContainer/LandingContainer'

const THEME_STORAGE_KEY = 'sb0rka-theme'
const prefersLightMql = '(prefers-color-scheme: light)'

function getSystemTheme(): 'light' | 'dark' {
  if (typeof window.matchMedia !== 'function') {
    return 'dark'
  }

  return window.matchMedia(prefersLightMql).matches ? 'light' : 'dark'
}

function readStoredTheme(): 'light' | 'dark' | null {
  try {
    const v = localStorage.getItem(THEME_STORAGE_KEY)
    if (v === 'light' || v === 'dark') {
      return v
    }
  } catch {
    /* ignore */
  }
  return null
}

function getInitialTheme(): 'light' | 'dark' {
  return readStoredTheme() ?? getSystemTheme()
}

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => getInitialTheme())

  const switchTheme = useCallback(() => {
    setTheme((currentTheme) => {
      const next = currentTheme === 'light' ? 'dark' : 'light'
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next)
      } catch {
        /* ignore */
      }
      return next
    })
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  return <LandingContainer onToggleTheme={switchTheme} theme={theme} />
}

export default App
