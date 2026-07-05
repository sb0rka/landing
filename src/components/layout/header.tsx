import { Link } from "react-router"
import { SborkaLogo } from "../logo"
import { buttonVariants } from "../ui/button"

export function Header() {
  return (
    <header className="border-border flex h-[var(--app-header-height)] shrink-0 items-center justify-between border-b">
      <div className="mx-auto flex w-full max-w-6xl flex-1 items-center justify-between px-4 md:px-8">
        <Link to="/" aria-label="На главную страницу Sborka">
          <SborkaLogo />
        </Link>
        <nav className="flex items-center gap-5 text-sm">
          <Link to="/">Цены</Link>
          <Link to="/">Документация</Link>
          <Link to="/" className={buttonVariants({ variant: "default" })}>
            Развернуть проект
          </Link>
          <Link to="/">Консоль</Link>
        </nav>
      </div>
    </header>
  )
}
