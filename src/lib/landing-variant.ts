import { useEffect } from "react"
import { useSearchParams } from "react-router"
import { ENV } from "@/lib/config"

export type LandingVariant = "ai-cloud" | "ai-soc" | "ai-api"

const UTM_CONTENT_KEY = "sb0rka.landing.utm_content"

const legacyLandingVariants = new Map<string, LandingVariant>([
  ["agent", "ai-cloud"],
  ["security", "ai-soc"],
  ["data", "ai-api"],
])

function isLandingVariant(value: string | null): value is LandingVariant {
  return value === "ai-cloud" || value === "ai-soc" || value === "ai-api"
}

function parseActiveUtmContent(raw: string | undefined): LandingVariant[] {
  const tags: LandingVariant[] = []
  for (const part of (raw ?? "").split(",")) {
    const tag = part.trim()
    if (!isLandingVariant(tag) || tags.includes(tag)) continue
    tags.push(tag)
  }
  return tags.length > 0 ? tags : ["ai-cloud"]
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

function getStoredUtmContent(): string | null {
  const value = sessionStorage.getItem(UTM_CONTENT_KEY)
  return value === null ? null : (legacyLandingVariants.get(value) ?? value)
}

export function useLandingVariant(): LandingVariant {
  const [searchParams] = useSearchParams()
  const utmContent = searchParams.get("utm_content")

  if (isActiveVariant(utmContent)) return utmContent
  try {
    return resolveLandingVariant(getStoredUtmContent())
  } catch {
    return defaultLandingVariant
  }
}

export function useCaptureUtmContent(): void {
  const [searchParams] = useSearchParams()
  const utmContent = searchParams.get("utm_content")

  useEffect(() => {
    if (!isActiveVariant(utmContent)) return
    try {
      if (!isActiveVariant(getStoredUtmContent())) {
        sessionStorage.setItem(UTM_CONTENT_KEY, utmContent)
      }
    } catch {
      /* ignore quota / private mode */
    }
  }, [utmContent])
}
