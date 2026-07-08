import { useTranslation } from "react-i18next"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { TerminalDemo } from "@/components/terminal-demo"

export function Hero() {
  const { t } = useTranslation()

  return (
    <section className="w-full">
      <div className="max-w-2xl py-20">
        <h1 className="mb-8 text-4xl font-bold tracking-tight md:text-6xl">
          {t("hero.title")}
        </h1>
        <div className="flex flex-col gap-3">
          <p className="font-bold">{t("hero.subtitle")}</p>
          <p>{t("hero.description")}</p>
          <p>{t("hero.availability")}</p>
        </div>
        <a
          href="https://console.sb0rka.ru/register"
          target="_blank"
          rel="noopener noreferrer"
          className={cn("my-6", buttonVariants({ variant: "default" }))}
        >
          {t("hero.cta")}
        </a>
        <p className="text-muted-foreground text-sm">{t("hero.badge")}</p>
      </div>
      <TerminalDemo />
    </section>
  )
}
