import { useStepCycle } from "@/hooks/use-step-cycle"
import { useTranslation } from "react-i18next"

interface DbRow {
  region: string
  revenue: string
  delta: string
}

interface Props {
  onLoop?: () => void
}

export function RevenueAnalyticsDemo({ onLoop }: Props) {
  const { t } = useTranslation()
  const activeStep = useStepCycle(3, 4200, onLoop)

  const planItems = (t("revenue-analytics-demo.planItems", {
    returnObjects: true,
  }) || []) as string[]
  const dbRows = (t("revenue-analytics-demo.dbRows", { returnObjects: true }) ||
    []) as DbRow[]

  const cardLayoutClass =
    "bg-card flex h-[285px] w-full max-w-[290px] flex-col justify-between rounded-lg border p-3.5 shadow-sm transition-[border-color,box-shadow] duration-500 sm:max-w-[320px] lg:max-w-none lg:flex-1"

  return (
    <div className="flex w-full flex-col items-center justify-center gap-4 py-2 font-mono text-[11px] select-none sm:py-6">
      <div className="flex w-full flex-col items-center justify-center gap-3 lg:flex-row lg:items-stretch lg:gap-4">
        <div
          className={`${cardLayoutClass} ${
            activeStep === 0
              ? "border-primary ring-primary/20 ring-1"
              : "border-border opacity-70"
          }`}
        >
          <div>
            <div className="border-border text-muted-foreground mb-2 flex items-center justify-between border-b pb-1.5 sm:mb-3 sm:pb-2">
              <span>{t("revenue-analytics-demo.agentTitle")}</span>
              <span
                className={
                  activeStep === 0 ? "text-primary animate-terminal-pulse" : ""
                }
              >
                {t("revenue-analytics-demo.agentActive")}
              </span>
            </div>
            <div className="text-muted-foreground space-y-1.5">
              <p className="text-primary font-bold">
                {t("revenue-analytics-demo.promptLabel")}
              </p>
              <p className="text-foreground leading-normal">
                "{t("revenue-analytics-demo.promptText")}"
              </p>
            </div>
          </div>

          <div className="border-border/50 space-y-1.5 border-t pt-2">
            <p className="text-primary font-bold">
              {t("revenue-analytics-demo.planLabel")}
            </p>
            <div className="space-y-1 text-[10px]">
              {planItems.map((item, idx) => {
                const isCompleted =
                  (activeStep === 1 && idx < 2) || (activeStep === 2 && idx < 5)
                const isCurrent =
                  (activeStep === 0 && idx < 2) ||
                  (activeStep === 1 && (idx === 2 || idx === 3)) ||
                  (activeStep === 2 && idx === 4)

                return (
                  <div
                    key={idx}
                    className={`transition-colors duration-300 ${
                      isCurrent
                        ? "text-primary font-bold"
                        : isCompleted
                          ? "text-muted-foreground/50 line-through"
                          : "text-muted-foreground"
                    }`}
                  >
                    {item} {isCurrent && "◀"}
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        <div className="flex h-6 w-full items-center justify-center lg:h-auto lg:w-12">
          <svg
            className="text-muted-foreground/30 h-6 w-6 lg:hidden"
            fill="none"
          >
            <line
              x1="50%"
              y1="0"
              x2="50%"
              y2="100%"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="4 4"
              className={`animate-terminal-dash ${
                activeStep === 0 ? "text-primary" : ""
              }`}
            />
          </svg>
          <svg
            className="text-muted-foreground/30 hidden h-6 w-full lg:block"
            fill="none"
          >
            <line
              x1="0"
              y1="50%"
              x2="100%"
              y2="50%"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="4 4"
              className={`animate-terminal-dash ${
                activeStep === 0 ? "text-primary" : ""
              }`}
            />
          </svg>
        </div>

        <div
          className={`${cardLayoutClass} ${
            activeStep === 1
              ? "border-primary ring-primary/20 ring-1"
              : "border-border opacity-70"
          }`}
        >
          <div>
            <div className="text-muted-foreground flex items-center justify-between">
              <span>{t("revenue-analytics-demo.sandboxTitle")}</span>
              <span className="text-[10px]">
                {t("revenue-analytics-demo.sandboxCpu")}
              </span>
            </div>

            <div className="my-2 flex h-24 items-center justify-center">
              <div className="animate-spin-slow relative flex h-full w-full items-center justify-center">
                <div
                  className="text-primary/75 absolute text-[8px] font-bold"
                  style={{ transform: "rotate(0deg) translateY(-38px)" }}
                >
                  POLICY
                </div>
                <div
                  className="text-primary/75 absolute text-[8px] font-bold"
                  style={{
                    transform:
                      "rotate(120deg) translateY(-38px) rotate(-120deg)",
                  }}
                >
                  CHECK
                </div>
                <div
                  className="text-primary/75 absolute text-[8px] font-bold"
                  style={{
                    transform:
                      "rotate(240deg) translateY(-38px) rotate(-240deg)",
                  }}
                >
                  QUERY
                </div>

                {[...Array(12)].map((_, i) => (
                  <div
                    key={i}
                    className="text-muted-foreground/40 dark:text-muted-foreground/30 absolute text-[12px] font-bold"
                    style={{
                      transform: `rotate(${i * 30 + 15}deg) translateY(-26px)`,
                    }}
                  >
                    *
                  </div>
                ))}

                <span className="text-foreground absolute text-[9px] font-bold tracking-widest">
                  RUN
                </span>
              </div>
            </div>
          </div>

          <div className="w-full space-y-1 text-center">
            <p className="text-muted-foreground">
              {t("revenue-analytics-demo.sandboxStatus")}{" "}
              <span className="text-foreground animate-terminal-pulse">
                AGENT RUN...
              </span>
            </p>
            <div className="bg-muted mx-auto h-1.5 w-28 overflow-hidden rounded-full sm:h-2">
              <div
                className="bg-primary h-full transition-[width] duration-1000"
                style={{ width: activeStep === 1 ? "100%" : "30%" }}
              />
            </div>
            <div className="text-muted-foreground mt-2 space-y-0.5 text-[9px]">
              <p>{t("revenue-analytics-demo.sandboxToken")}</p>
              <p>{t("revenue-analytics-demo.sandboxScope")}</p>
              <p className="border-border/50 border-t pt-1 text-[8px]">
                {t("revenue-analytics-demo.sandboxSpecs")}
              </p>
            </div>
          </div>
        </div>

        <div className="flex h-6 w-full items-center justify-center lg:h-auto lg:w-12">
          <svg
            className="text-muted-foreground/30 h-6 w-6 lg:hidden"
            fill="none"
          >
            <line
              x1="50%"
              y1="0"
              x2="50%"
              y2="100%"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="4 4"
              className={`animate-terminal-dash ${
                activeStep === 1 ? "text-primary" : ""
              }`}
            />
          </svg>
          <svg
            className="text-muted-foreground/30 hidden h-6 w-full lg:block"
            fill="none"
          >
            <line
              x1="0"
              y1="50%"
              x2="100%"
              y2="50%"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="4 4"
              className={`animate-terminal-dash ${
                activeStep === 1 ? "text-primary" : ""
              }`}
            />
          </svg>
        </div>

        <div
          className={`${cardLayoutClass} ${
            activeStep === 2
              ? "border-primary ring-primary/20 ring-1"
              : "border-border opacity-70"
          }`}
        >
          <div>
            <div className="border-border text-muted-foreground mb-2 flex items-center justify-between border-b pb-1.5 sm:mb-3 sm:pb-2">
              <span>{t("revenue-analytics-demo.dbTitle")}</span>
              <span>{t("revenue-analytics-demo.dbPort")}</span>
            </div>
            <div className="text-muted-foreground space-y-1">
              <p className="text-primary font-bold">
                {t("revenue-analytics-demo.dbResult")}
              </p>
              <div className="border-border/50 bg-muted/30 text-foreground overflow-x-auto rounded border p-2 font-mono text-[9px]">
                <table className="w-full min-w-[150px] text-left">
                  <thead>
                    <tr className="border-border/50 text-muted-foreground border-b">
                      <th className="pr-2 pb-1">
                        {t("revenue-analytics-demo.dbCols.region")}
                      </th>
                      <th className="pr-2 pb-1">
                        {t("revenue-analytics-demo.dbCols.revenue")}
                      </th>
                      <th className="pb-1 text-right">
                        {t("revenue-analytics-demo.dbCols.delta")}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {dbRows.map((row, idx) => {
                      const isPositive = row.delta.startsWith("+")
                      return (
                        <tr key={idx} className={idx > 0 ? "opacity-90" : ""}>
                          <td className="py-1 pr-2">{row.region}</td>
                          <td className="py-1 pr-2 font-bold">{row.revenue}</td>
                          <td
                            className={`py-1 text-right font-bold ${
                              isPositive
                                ? "text-emerald-500 dark:text-emerald-400"
                                : "text-destructive"
                            }`}
                          >
                            {row.delta}
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <p className="text-muted-foreground border-border/50 border-t pt-1.5 text-[9px]">
            {t("revenue-analytics-demo.dbFooter")}
          </p>
        </div>
      </div>
    </div>
  )
}
