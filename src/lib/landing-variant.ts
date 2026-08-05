import { useSearchParams } from "react-router"

export type LandingVariant = "common" | "ir"

export function resolveLandingVariant(
  utmValue: string | null,
): LandingVariant {
  if (utmValue === "ir") return "ir"
  return "common"
}

export function useLandingVariant(): LandingVariant {
  const [searchParams] = useSearchParams()
  return resolveLandingVariant(searchParams.get("utm_content"))
}
