import { useTranslation } from "react-i18next"

interface FeatureCardProps {
  title: string
  paragraphs: string[]
}

function FeatureCard({ title, paragraphs }: FeatureCardProps) {
  return (
    <div className="border-border bg-card text-card-foreground flex flex-col space-y-3 rounded-lg border p-6 shadow-sm">
      <h3 className="text-lg font-bold tracking-tight">{title}</h3>
      {paragraphs.map((paragraph, idx) => (
        <p key={idx} className="text-muted-foreground text-sm leading-relaxed">
          {paragraph}
        </p>
      ))}
    </div>
  )
}

export function Features() {
  const { t } = useTranslation()
  const featureKeys = ["postgres", "ai", "secrets"] as const

  return (
    <section className="grid grid-cols-1 gap-5 md:grid-cols-3">
      {featureKeys.map((key) => {
        const paragraphs = t(`features.items.${key}.paragraphs`, {
          returnObjects: true,
        }) as string[]

        return (
          <FeatureCard
            key={key}
            title={t(`features.items.${key}.title`)}
            paragraphs={paragraphs}
          />
        )
      })}
    </section>
  )
}
