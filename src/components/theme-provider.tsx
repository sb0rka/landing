import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react"

type Theme = "dark" | "light"

interface ThemeProviderProps {
  children: React.ReactNode
}

interface ThemeProviderState {
  theme: Theme
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeProviderState>({
  theme: getSystemTheme(),
  toggleTheme: () => null,
})
const themeStorageKey = "Sb0rka.landing.theme"

function getSystemTheme() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light"
}

function applyThemeToDOM(theme: "light" | "dark") {
  const root = document.documentElement
  root.classList.remove("light", "dark")
  root.classList.add(theme)
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(
    () => (localStorage.getItem(themeStorageKey) as Theme) || getSystemTheme(),
  )
  applyThemeToDOM(theme)

  const toggleTheme = useCallback(() => {
    const nextTheme = theme === "dark" ? "light" : "dark"
    setTheme(nextTheme)
  }, [theme])

  useEffect(() => {
    localStorage.setItem(themeStorageKey, theme)
    applyThemeToDOM(theme)
  }, [theme])

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (context == undefined)
    throw new Error("useTheme must be used within a ThemeProvider")
  return context
}
