import { useCallback, useState } from "react"
import { useSearchParams } from "react-router"
import { SecurityInvestigationDemo } from "./security-investigation-demo"
import { RevenueAnalyticsDemo } from "./revenue-analytics-demo"

const LOOPS_BEFORE_SWITCH = 3

type Variant = "security" | "revenue"

interface DemoState {
  variant: Variant
  loopCount: number
}

function resolveInitialVariant(utmValue: string | null): Variant {
  if (utmValue === "revenue") return "revenue"
  return "security"
}

export function DemoSwitcher() {
  const [searchParams] = useSearchParams()
  const utmValue = searchParams.get("utm_content")

  const [state, setState] = useState<DemoState>(() => ({
    variant: resolveInitialVariant(utmValue),
    loopCount: 0,
  }))

  const handleLoop = useCallback(() => {
    setState((prev) => {
      const nextLoopCount = prev.loopCount + 1
      if (nextLoopCount >= LOOPS_BEFORE_SWITCH) {
        return {
          variant: prev.variant === "security" ? "revenue" : "security",
          loopCount: 0,
        }
      }
      return {
        ...prev,
        loopCount: nextLoopCount,
      }
    })
  }, [])

  return state.variant === "security" ? (
    <SecurityInvestigationDemo onLoop={handleLoop} />
  ) : (
    <RevenueAnalyticsDemo onLoop={handleLoop} />
  )
}
