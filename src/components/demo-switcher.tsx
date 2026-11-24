import { useLandingVariant } from "@/lib/landing-variant"
import { AgentRuntimeDemo } from "./agent-runtime-demo"
import { RevenueAnalyticsDemo } from "./revenue-analytics-demo"
import { SecurityInvestigationDemo } from "./security-investigation-demo"

export function DemoSwitcher() {
  const variant = useLandingVariant()

  if (variant === "security") return <SecurityInvestigationDemo />
  if (variant === "agent") return <AgentRuntimeDemo />
  return <RevenueAnalyticsDemo />
}
