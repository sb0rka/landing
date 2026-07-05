import { Link } from "react-router"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function Hero() {
  return (
    <section className="max-w-2xl py-20">
      <h1 className="mb-8 text-4xl font-bold tracking-tight md:text-6xl">
        Запустите PostgreSQL за минуту.
      </h1>
      <div className="flex flex-col gap-3">
        <p className="font-bold">
          Без SSH-консоли. Без инженера. Без сложностей.
        </p>
        <p>
          Sb0rka — платформа для развертывания баз данных и агентов в безопасном
          окружении. Подключите свои LLM модели, организуйте доступ команды к
          данным, разверните opensource приложения и другие сервисы.
        </p>
        <p>Мы позаботимся о бэкапах, телеметрии и доступности.</p>
      </div>
      <Link
        to="/"
        className={cn("my-6", buttonVariants({ variant: "default" }))}
      >
        Развернуть проект
      </Link>
      <p className="text-muted-foreground text-sm">
        Бесплатный старт ⋅ Без карты ⋅ Запуск за пару минут
      </p>
    </section>
  )
}
