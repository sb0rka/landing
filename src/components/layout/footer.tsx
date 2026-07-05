import { Link } from "react-router"
import { IoLogoGithub } from "react-icons/io"
import { BsTelegram } from "react-icons/bs"
import { SborkaLogo } from "../logo"

export function Footer() {
  return (
    <footer className="border-border flex shrink-0 items-center justify-between border-t pt-20 pb-6">
      <div className="mx-auto w-full max-w-6xl flex-1 items-center justify-between px-4 md:px-8">
        <div className="flex justify-between">
          <div className="flex flex-col gap-2">
            <SborkaLogo />
            <p className="text-muted-foreground">
              Управляемая инфраструктура для цифровых сервисов: базы данных,
              секреты и телеметрия
            </p>
          </div>
          <div className="flex justify-between gap-6">
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Статус
                </Link>
              </li>
              <li>
                <Link
                  to="/"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Документация
                </Link>
              </li>
              <li>
                <Link
                  to="/"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Юридическая информация
                </Link>
              </li>
            </ul>
            <div className="flex gap-2 text-2xl">
              <Link to="/" aria-label="Наш репозиторий на GitHub">
                <IoLogoGithub />
              </Link>
              <Link to="/" aria-label="Наш телеграмм канал">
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
