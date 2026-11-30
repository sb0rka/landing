import { useLandingVariant } from "@/lib/landing-variant"
import { AiApiDemo } from "./ai-api-demo"
import { AiCloudDemo } from "./ai-cloud-demo"
import { AiSocDemo } from "./ai-soc-demo"

export function DemoSwitcher() {
  const variant = useLandingVariant()

  if (variant === "ai-soc") return <AiSocDemo />
  if (variant === "ai-cloud") return <AiCloudDemo />
  return <AiApiDemo />
}
