import { useEffect } from "react"
import { useSearchParams } from "react-router"

export type LandingVariant = "common" | "ir" | "data"

const UTM_CONTENT_KEY = "sb0rka.landing.utm_content"

function isKnownVariant(value: string | null): value is LandingVariant {
  return value === "ir" || value === "data" || value === "common"
}

export function resolveLandingVariant(
  utmValue: string | null,
): LandingVariant {
  if (utmValue === "ir") return "ir"
  if (utmValue === "data") return "data"
  return "common"
}

export function useLandingVariant(): LandingVariant {
  const [searchParams] = useSearchParams()
  const utmContent = searchParams.get("utm_content")

  if (isKnownVariant(utmContent)) return utmContent
  try {
    return resolveLandingVariant(sessionStorage.getItem(UTM_CONTENT_KEY))
  } catch {
    return "common"
  }
}

export function useCaptureUtmContent(): void {
  const [searchParams] = useSearchParams()

  useEffect(() => {
    const utmContent = searchParams.get("utm_content")
    if (utmContent === null) return
    if (!isKnownVariant(utmContent)) return
    try {
      sessionStorage.setItem(UTM_CONTENT_KEY, utmContent)
    } catch {
      /* ignore quota / private mode */
    }
  }, [searchParams])
}
