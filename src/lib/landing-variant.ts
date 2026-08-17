import { useEffect } from "react"
import { useSearchParams } from "react-router"
import { ENV } from "@/lib/config"

export type LandingVariant = "agent" | "security" | "data"

const UTM_CONTENT_KEY = "sb0rka.landing.utm_content"

function isLandingVariant(value: string | null): value is LandingVariant {
  return value === "agent" || value === "security" || value === "data"
}

function parseActiveUtmContent(raw: string | undefined): LandingVariant[] {
  const tags: LandingVariant[] = []
  for (const part of (raw ?? "").split(",")) {
    const tag = part.trim()
    if (!isLandingVariant(tag) || tags.includes(tag)) continue
    tags.push(tag)
  }
  return tags.length > 0 ? tags : ["agent"]
}

const activeUtmContent = parseActiveUtmContent(ENV.UTM.activeContent)
const defaultLandingVariant = activeUtmContent[0]

function isActiveVariant(value: string | null): value is LandingVariant {
  return isLandingVariant(value) && activeUtmContent.includes(value)
}

export function resolveLandingVariant(
  utmValue: string | null,
): LandingVariant {
  if (isActiveVariant(utmValue)) return utmValue
  return defaultLandingVariant
}

export function useLandingVariant(): LandingVariant {
  const [searchParams] = useSearchParams()
  const utmContent = searchParams.get("utm_content")

  if (isActiveVariant(utmContent)) return utmContent
  try {
    return resolveLandingVariant(sessionStorage.getItem(UTM_CONTENT_KEY))
  } catch {
    return defaultLandingVariant
  }
}

export function useCaptureUtmContent(): void {
  const [searchParams] = useSearchParams()

  useEffect(() => {
    const utmContent = searchParams.get("utm_content")
    if (!isActiveVariant(utmContent)) return
    try {
      sessionStorage.setItem(UTM_CONTENT_KEY, utmContent)
    } catch {
      /* ignore quota / private mode */
    }
  }, [searchParams])
}
