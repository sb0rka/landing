import { Link } from "react-router"
import { useTranslation } from "react-i18next"
import { SborkaLogo } from "@components/logo"
import { buttonVariants } from "@components/ui/button"
import { LanguageSwitcher } from "@components/language-switcher"
import { ThemeSwitcher } from "@components/theme-switcher"

export function Header() {
  const { t } = useTranslation()

  return (
    <header className="border-border flex h-[var(--app-header-height)] shrink-0 items-center justify-between border-b">
      <div className="mx-auto flex w-full max-w-6xl flex-1 items-center justify-between px-4 md:px-8">
        <Link to="/" aria-label={t("a11y.goToHome")}>
          <SborkaLogo />
        </Link>
        <div className="flex gap-5">
          <nav className="flex items-center gap-5 text-sm">
            <a href="/#pricing">{t("header.pricing")}</a>
            <Link to="https://docs.sb0rka.com" target="_blank">
              {t("header.docs")}
            </Link>
            <Link to="/" className={buttonVariants({ variant: "default" })}>
              {t("header.deploy")}
            </Link>
            <Link to="https://console.sb0rka.ru" target="_blank">
              {t("header.console")}
            </Link>
          </nav>
          <LanguageSwitcher />
          <ThemeSwitcher />
        </div>
      </div>
    </header>
  )
}
