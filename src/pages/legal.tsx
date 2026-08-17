import { useTranslation } from "react-i18next"
import { LuExternalLink } from "react-icons/lu"
import { ENV } from "@/lib/config"

export function LegalPage() {
  const { t, i18n } = useTranslation()
  const address = i18n.language?.startsWith("ru")
    ? ENV.LEGAL.address.ru
    : ENV.LEGAL.address.en

  return (
    <div className="flex w-full flex-col gap-10 py-10">
      <div className="flex flex-col gap-5">
        <h1 className="text-2xl font-bold">{t("legalPage.title")}</h1>
        <ul className="space-y-2 text-sm">
          <li>{t("legalPage.entity")}</li>
          {ENV.LEGAL.inn && (
            <li>
              {t("legalPage.inn")}: {ENV.LEGAL.inn}
            </li>
          )}
          {address && (
            <li>
              {t("legalPage.address")}: {address}
            </li>
          )}
          {ENV.LEGAL.email && (
            <li>
              {t("legalPage.email")}:{" "}
              <a
                href={`mailto:${ENV.LEGAL.email}`}
                className="hover:text-muted-foreground underline transition-colors"
              >
                {ENV.LEGAL.email}
              </a>
            </li>
          )}
        </ul>
      </div>

      {ENV.LEGAL.hasDocuments && (
        <div className="flex flex-col gap-3">
          <h3 className="font-bold">{t("legalPage.documents")}</h3>
          <ul className="space-y-2 text-sm">
            {ENV.LEGAL.privacyUrl && (
              <li>
                <a
                  href={ENV.LEGAL.privacyUrl}
                  className="hover:text-muted-foreground inline-flex items-center gap-1.5 underline transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t("legalPage.privacy")}
                  <LuExternalLink className="text-xs opacity-75" />
                </a>
              </li>
            )}
            {ENV.LEGAL.cookieUrl && (
              <li>
                <a
                  href={ENV.LEGAL.cookieUrl}
                  className="hover:text-muted-foreground inline-flex items-center gap-1.5 underline transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t("legalPage.cookies")}
                  <LuExternalLink className="text-xs opacity-75" />
                </a>
              </li>
            )}
            {ENV.LEGAL.termsUrl && (
              <li>
                <a
                  href={ENV.LEGAL.termsUrl}
                  className="hover:text-muted-foreground inline-flex items-center gap-1.5 underline transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t("legalPage.terms")}
                  <LuExternalLink className="text-xs opacity-75" />
                </a>
              </li>
            )}
            {ENV.LEGAL.offerUrl && (
              <li>
                <a
                  href={ENV.LEGAL.offerUrl}
                  className="hover:text-muted-foreground inline-flex items-center gap-1.5 underline transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t("legalPage.offer")}
                  <LuExternalLink className="text-xs opacity-75" />
                </a>
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  )
}
