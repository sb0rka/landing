import { useEffect, useState } from "react"
import { Trans, useTranslation } from "react-i18next"
import { Button } from "./ui/button"
import { ENV } from "@/lib/config"
import { cn } from "@/lib/utils"

export function CookieNotice() {
  const { t } = useTranslation()
  const [open, setOpen] = useState(
    () => localStorage.getItem("sb0rka.cookie-accepted") !== "1",
  )
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const cap = window.matchMedia("(max-width: 640px)").matches ? 96 : 65
      setOffset(Math.min(window.scrollY, cap))
    }
    onScroll()
    window.addEventListener("scroll", onScroll)

    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const handleAccept = () => {
    localStorage.setItem("sb0rka.cookie-accepted", "1")
    setOpen(false)
  }

  return open ? (
    <div
      className={cn(
        "w-full fixed bottom-0 left-0 right-0 bg-foreground text-background p-4 shadow-lg flex flex-col sm:flex-row gap-4 items-center justify-center z-50 transition-all duration-300",
      )}
      style={{ transform: `translateY(-${offset}px)` }}
    >
      <span className="text-sm">
        <Trans
          i18nKey="cookie-notice.description"
          components={{
            cookie: (
              <a
                href={ENV.LEGAL.cookiePolicyLink}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2"
              />
            ),
          }}
        />
      </span>
      <Button
        variant="outline"
        className="text-foreground text-sm w-full sm:w-auto"
        onClick={handleAccept}
      >
        {t("cookie-notice.cta")}
      </Button>
    </div>
  ) : null
}
