import { Outlet } from "react-router-dom"
import { Header } from "./header"
import { Footer } from "./footer"

export function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="mx-auto flex w-full max-w-6xl flex-1 px-4 md:px-8">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
