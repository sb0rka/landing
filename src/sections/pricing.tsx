import { useTranslation } from "react-i18next"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface PricingCardProps {
  title: string
  description: string
  price: string
  period?: string
  features: string[]
  cta: string
  isFeatured?: boolean
  buttonVariant: "default" | "outline"
}

function PricingCard({
  title,
  description,
  price,
  period,
  features,
  cta,
  isFeatured = false,
  buttonVariant,
}: PricingCardProps) {
  return (
    <div
      className={cn(
        "border-border bg-card text-card-foreground flex flex-col justify-between rounded-lg border p-6 transition-all",
        isFeatured
          ? "border-foreground relative z-10 border-2 shadow-md"
          : "shadow-sm",
      )}
    >
      <div>
        <h3 className="text-lg font-bold tracking-tight">{title}</h3>
        <p className="text-muted-foreground mt-1 text-sm">{description}</p>

        <div className="my-6">
          <span className="text-4xl font-bold tracking-tight">{price}</span>
          {period && <span className="text-md ml-1 font-bold">{period}</span>}
        </div>

        <ul className="mb-6 space-y-2">
          {features.map((feature, idx) => (
            <li key={idx} className="text-muted-foreground text-sm">
              {feature}
            </li>
          ))}
        </ul>
      </div>

      <Button variant={buttonVariant} className="mt-auto cursor-pointer">
        {cta}
      </Button>
    </div>
  )
}

export function Pricing() {
  const { t } = useTranslation()

  const plans = [
    {
      key: "free",
      isFeatured: false,
      buttonVariant: "outline" as const,
    },
    {
      key: "start",
      isFeatured: true,
      buttonVariant: "default" as const,
    },
    {
      key: "custom",
      isFeatured: false,
      buttonVariant: "outline" as const,
    },
  ]

  return (
    <section
      id="pricing"
      className="grid w-full grid-cols-1 items-stretch gap-5 md:grid-cols-3"
    >
      {plans.map((plan) => {
        const features = t(`pricing.cards.${plan.key}.features`, {
          returnObjects: true,
        }) as string[]

        return (
          <PricingCard
            key={plan.key}
            title={t(`pricing.cards.${plan.key}.title`)}
            description={t(`pricing.cards.${plan.key}.description`)}
            price={t(`pricing.cards.${plan.key}.price`)}
            period={t(`pricing.cards.${plan.key}.period`) || undefined}
            features={features}
            cta={t(`pricing.cards.${plan.key}.cta`)}
            isFeatured={plan.isFeatured}
            buttonVariant={plan.buttonVariant}
          />
        )
      })}
    </section>
  )
}
