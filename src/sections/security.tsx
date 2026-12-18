import { useTranslation } from "react-i18next"

export function Security() {
  const { t } = useTranslation()

  return (
    <section className="my-10 flex flex-col gap-3 text-center">
      <h2 className="text-xl font-bold tracking-tight">
        {t("security.title")}
      </h2>
      <p className="text-muted-foreground text-sm">{t("security.subtitle")}</p>
      <p className="text-muted-foreground/80 mt-5 text-xs">
        {t("security.exception")}
      </p>
    </section>
  )
}
