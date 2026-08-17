import { Link } from "react-router"
import { useTranslation } from "react-i18next"
import { IoLogoGithub } from "react-icons/io"
import { BsTelegram } from "react-icons/bs"
import { LuExternalLink } from "react-icons/lu"
import { LogoLink } from "../logo"
import { SourceCraftIcon } from "../source-craft-icon"

export function Footer() {
  const { t, i18n } = useTranslation()
  const isRu = i18n.language?.startsWith("ru")

  return (
    <footer className="border-border flex shrink-0 items-center justify-between border-t pt-20 pb-6">
      <div className="mx-auto w-full max-w-6xl flex-1 items-center justify-between px-4 md:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:gap-0">
          <div className="flex max-w-sm flex-col gap-3">
            <LogoLink />
            <p className="text-muted-foreground mt-2 text-sm leading-relaxed whitespace-pre-line">
              {t("footer.description")}
            </p>
          </div>

          <div className="flex flex-wrap items-start gap-8 sm:gap-16">
            <ul className="space-y-3.5 text-sm">
              <li>
                <a
                  href={t("links.docs")}
                  className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 font-medium transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t("footer.docs")}
                  <LuExternalLink className="text-xs" />
                </a>
              </li>
              <li>
                <Link
                  to="/legal"
                  className="text-muted-foreground hover:text-foreground font-medium transition-colors"
                >
                  {t("footer.legal")}
                </Link>
              </li>
            </ul>

            <div className="flex gap-4 text-2xl">
              <a
                href={t("links.repository")}
                aria-label={t("a11y.repo")}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                {isRu ? <SourceCraftIcon /> : <IoLogoGithub />}
              </a>
              <a
                href="https://t.me/sb0rkacloud"
                aria-label={t("a11y.telegramChannel")}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <BsTelegram />
              </a>
            </div>
          </div>
        </div>

        {isRu && (
          <div className="border-border/40 mt-10 border-t pt-6">
            <p className="text-muted-foreground/80 max-w-3xl text-xs leading-relaxed">
              {t("footer.grantNotice")}
            </p>
          </div>
        )}

        <div className="text-muted-foreground border-border/60 mt-6 flex flex-col justify-between gap-4 border-t pt-6 text-xs font-medium sm:flex-row">
          <span>© 2026 {t("legalPage.entity")}</span>
          <a
            href={`mailto:contact@sb0rka.ru`}
            className="hover:text-foreground underline-offset-4 transition-colors hover:underline"
          >
            contact@sb0rka.ru
          </a>
        </div>
      </div>
    </footer>
  )
}
