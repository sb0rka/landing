import { Link } from "react-router"
import { useTranslation } from "react-i18next"
import { IoLogoGithub } from "react-icons/io"
import { BsTelegram } from "react-icons/bs"
import { SborkaLogo } from "../logo"

export function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="border-border flex shrink-0 items-center justify-between border-t pt-20 pb-6">
      <div className="mx-auto w-full max-w-6xl flex-1 items-center justify-between px-4 md:px-8">
        <div className="flex justify-between">
          <div className="flex flex-col gap-2">
            <SborkaLogo />
            <p className="text-muted-foreground">{t("footer.description")}</p>
          </div>
          <div className="flex justify-between gap-6">
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  {t("footer.status")}
                </Link>
              </li>
              <li>
                <Link
                  to="https://docs.sb0rka.com"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  target="_blank"
                >
                  {t("footer.docs")}
                </Link>
              </li>
              <li>
                <Link
                  to="/legal"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  {t("footer.legal")}
                </Link>
              </li>
            </ul>
            <div className="flex gap-2 text-2xl">
              <Link
                to="https://github.com/sb0rka/sb0rka"
                aria-label={t("footer.gitHubRepo")}
                target="_blank"
              >
                <IoLogoGithub />
              </Link>
              <Link
                to="/"
                aria-label={t("footer.telegramChannel")}
                target="_blank"
              >
                <BsTelegram />
              </Link>
            </div>
          </div>
        </div>

        <div className="text-muted-foreground mt-5 flex justify-between">
          <span>2026 © Sb0rka</span>
          <span>contact@sb0rka.ru</span>
        </div>
      </div>
    </footer>
  )
}
