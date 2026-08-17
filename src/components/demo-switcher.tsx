import { useLandingVariant } from "@/lib/landing-variant"
import { SecurityInvestigationDemo } from "./security-investigation-demo"
import { RevenueAnalyticsDemo } from "./revenue-analytics-demo"

export function DemoSwitcher() {
  const variant = useLandingVariant()

  return variant === "security" ? (
    <SecurityInvestigationDemo />
  ) : (
    <RevenueAnalyticsDemo />
  )
}
