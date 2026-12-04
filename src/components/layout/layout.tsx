import { Outlet } from "react-router"
import { Header } from "./header"
import { Footer } from "./footer"
import { useCaptureUtmContent } from "@/lib/landing-variant"
import { CookieNotice } from "../cookie-notice"

export function Layout() {
  useCaptureUtmContent()

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="mx-auto flex w-full max-w-6xl flex-1 px-4 md:px-8">
        <Outlet />
      </main>
      <Footer />
      <CookieNotice />
    </div>
  )
}
