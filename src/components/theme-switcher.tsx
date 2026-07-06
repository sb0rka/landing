import { Button } from "@components/ui/button"
import { LuMoon, LuSun } from "react-icons/lu"
import { useTheme } from "./theme-provider"

export function ThemeSwitcher() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === "dark"

  return (
    <Button
      variant="ghost"
      size="icon"
      className="aspect-square rounded-full text-xl"
      onClick={toggleTheme}
    >
      {isDark ? <LuMoon /> : <LuSun />}
    </Button>
  )
}
