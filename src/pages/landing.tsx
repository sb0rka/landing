import { Hero } from "@/sections/hero"
import { Security } from "@/sections/security"
import { Supported } from "@/sections/supported"
import { DemoSwitcher } from "@/components/demo-switcher"

export function LandingPage() {
  return (
    <div className="w-full py-10">
      <Hero />
      <Supported />
      <DemoSwitcher />
      <Security />
    </div>
  )
}
