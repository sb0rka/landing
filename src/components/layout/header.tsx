import { useState } from "react"
import { useTranslation } from "react-i18next"
import { LuMenu } from "react-icons/lu"
import { LogoLink } from "@/components/logo"
import { Button, buttonVariants } from "@/components/ui/button"
import { LanguageSwitcher } from "@/components/language-switcher"
import { ThemeSwitcher } from "@/components/theme-switcher"
import { cn } from "@/lib/utils"

interface MobileMenuProps {
  isOpen: boolean
  toggleMenu: () => void
}

function MobileMenu({ isOpen, toggleMenu }: MobileMenuProps) {
  const { t } = useTranslation()

  if (!isOpen) return null

  return (
    <>
      <div className="fixed inset-0 z-40 md:hidden" onClick={toggleMenu} />
      <nav className="bg-background border-border absolute top-12 right-0 z-50 flex min-w-[240px] flex-col gap-4 rounded-lg border p-6 shadow-lg md:hidden">
        <a
          href="/#pricing"
          onClick={toggleMenu}
          className="text-muted-foreground hover:text-foreground py-1 text-sm font-medium transition-colors"
        >
          {t("header.pricing")}
        </a>
        <a
          href="https://docs.sb0rka.com"
          target="_blank"
          rel="noopener noreferrer"
          onClick={toggleMenu}
          className="text-muted-foreground hover:text-foreground py-1 text-sm font-medium transition-colors"
        >
          {t("header.docs")}
        </a>
        <a
          href="https://console.sb0rka.ru"
          target="_blank"
          rel="noopener noreferrer"
          onClick={toggleMenu}
          className="text-muted-foreground hover:text-foreground py-1 text-sm font-medium transition-colors"
        >
          {t("header.console")}
        </a>

        <div className="border-border/60 my-1 border-t" />

        <a
          href="https://console.sb0rka.ru/register"
          target="_blank"
          rel="noopener noreferrer"
          onClick={toggleMenu}
          className={cn(
            buttonVariants({ variant: "default" }),
            "w-full justify-center",
          )}
        >
          {t("header.deploy")}
        </a>
      </nav>
    </>
  )
}

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const { t } = useTranslation()

  function toggleMenu() {
    setIsOpen(!isOpen)
  }

  return (
    <header className="border-border bg-background sticky top-0 z-50 flex h-[var(--app-header-height)] shrink-0 items-center justify-between border-b">
      <div className="mx-auto flex w-full max-w-6xl flex-1 items-center justify-between px-4 md:px-8">
        <LogoLink />
        <div className="flex items-center gap-2 md:gap-5">
          <nav className="hidden items-center gap-5 text-sm md:flex">
            <a
              href="/#pricing"
              className="text-muted-foreground hover:text-foreground font-medium transition-colors"
            >
              {t("header.pricing")}
            </a>
            <a
              href="https://docs.sb0rka.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground font-medium transition-colors"
            >
              {t("header.docs")}
            </a>
            <a
              href="https://console.sb0rka.ru/register"
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "default" })}
            >
              {t("header.deploy")}
            </a>
            <a
              href="https://console.sb0rka.ru"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground font-medium transition-colors"
            >
              {t("header.console")}
            </a>
          </nav>

          <LanguageSwitcher />
          <ThemeSwitcher />

          <div className="relative flex items-center md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleMenu}
              className="aspect-square rounded-full text-xl"
              aria-label="Toggle menu"
            >
              <LuMenu />
            </Button>
            <MobileMenu isOpen={isOpen} toggleMenu={toggleMenu} />
          </div>
        </div>
      </div>
    </header>
  )
}
