import { useTranslation } from "react-i18next"

export function Supported() {
  const { t } = useTranslation()

  return (
    <section className="mt-2 mb-16 flex flex-col gap-8 text-center select-none">
      <h2 className="text-xl font-bold">{t("supported.title")}</h2>
      <div className="mx-auto grid w-full max-w-[22rem] grid-cols-2 items-center justify-items-center gap-x-8 gap-y-10 md:max-w-5xl md:grid-cols-4 md:gap-x-16">
        <div className="flex items-center justify-center">
          <img
            src="https://static.sb0rka.ru/landing/imos.png"
            alt={t("supported.imos")}
            className="h-10 w-auto object-contain opacity-80 contrast-125 grayscale invert-0 dark:brightness-200"
          />
        </div>

        <div className="flex items-center justify-center">
          <img
            src="https://static.sb0rka.ru/landing/fasie.png"
            alt={t("supported.fasie")}
            className="h-12 w-auto object-contain opacity-80 contrast-125 grayscale dark:invert translate-x-8 md:translate-x-0"
          />
        </div>

        <div className="flex items-center justify-center">
          <img
            src="https://static.sb0rka.ru/landing/putp.png"
            alt={t("supported.putp")}
            className="h-16 w-auto object-contain opacity-80 contrast-50 grayscale dark:invert"
          />
        </div>

        <div className="flex items-center justify-center">
          <img
            src="https://static.sb0rka.ru/landing/itmo.png"
            alt={t("supported.itmo")}
            className="h-8 w-auto object-contain opacity-50 contrast-125 grayscale dark:invert translate-x-8 md:translate-x-0"
          />
        </div>
      </div>
    </section>
  )
}
