import { useTranslation } from "react-i18next"

export function Security() {
  const { t } = useTranslation()

  return (
    <section className="my-28 flex flex-col gap-3 text-center">
      <h2 className="text-xl font-bold tracking-tight">
        {t("security.title")}
      </h2>
      <p className="text-muted-foreground text-sm">{t("security.subtitle")}</p>
    </section>
  )
}
