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
            {ENV.LEGAL.cookiePolicyLink && (
              <li>
                <a
                  href={ENV.LEGAL.cookiePolicyLink}
                  className="hover:text-muted-foreground inline-flex items-center gap-1.5 underline transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t("legalPage.cookies")}
                  <LuExternalLink className="text-xs opacity-75" />
                </a>
              </li>
            )}
            {ENV.LEGAL.personalDataPolicyLink && (
              <li>
                <a
                  href={ENV.LEGAL.personalDataPolicyLink}
                  className="hover:text-muted-foreground inline-flex items-center gap-1.5 underline transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t("legalPage.personalData")}
                  <LuExternalLink className="text-xs opacity-75" />
                </a>
              </li>
            )}
            {ENV.LEGAL.publicOfferLink && (
              <li>
                <a
                  href={ENV.LEGAL.publicOfferLink}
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
