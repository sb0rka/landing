import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { LuMoon, LuSun } from "react-icons/lu"
import { useTranslation } from "react-i18next"
import { Button } from "@/components/ui/button"
import { useTheme } from "./theme-provider"

const iconTransition = {
  duration: 0.45,
  ease: [0.4, 0, 0.2, 1] as const,
}

export function ThemeSwitcher() {
  const { theme, toggleTheme } = useTheme()
  const { t } = useTranslation()
  const reduceMotion = useReducedMotion()

  const isDark = theme === "dark"

  return (
    <Button
      variant="outline"
      size="icon"
      className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full"
      onClick={toggleTheme}
      aria-label={t("header.toggleTheme")}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isDark ? "moon" : "sun"}
          className="absolute inset-0 flex items-center justify-center"
          initial={
            reduceMotion
              ? { opacity: 0 }
              : { rotate: 180, scale: 0.4, opacity: 0 }
          }
          animate={{ rotate: 0, scale: 1, opacity: 1 }}
          exit={
            reduceMotion
              ? { opacity: 0 }
              : { rotate: -180, scale: 0.4, opacity: 0 }
          }
          transition={reduceMotion ? { duration: 0.15 } : iconTransition}
        >
          {isDark ? (
            <LuMoon className="h-4 w-4" />
          ) : (
            <LuSun className="h-4 w-4" />
          )}
        </motion.span>
      </AnimatePresence>
    </Button>
  )
}
