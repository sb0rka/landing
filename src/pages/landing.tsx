import { Hero } from "@/sections/hero"
import { Audience } from "@/sections/audience"
import { Features } from "@/sections/features"
import { Security } from "@/sections/security"
import { Pricing } from "@/sections/pricing"

export function LandingPage() {
  return (
    <div className="w-full py-10">
      <Hero />
      <Audience />
      <Features />
      <Security />
      <Pricing />
    </div>
  )
}
