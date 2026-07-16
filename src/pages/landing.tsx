import { Hero } from "@/sections/hero"
import { Audience } from "@/sections/audience"
import { Features } from "@/sections/features"
import { Security } from "@/sections/security"
import { Pricing } from "@/sections/pricing"
import { Supported } from "@/sections/supported"
import { ENV } from "@/lib/config"

export function LandingPage() {
  return (
    <div className="w-full py-10">
      <Hero />
      <Supported />
      <Audience />
      <Features />
      <Security />
      {!ENV.FEATURES.hidePrice && <Pricing />}
    </div>
  )
}
