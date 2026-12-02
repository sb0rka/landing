import { useId, useState, type ReactNode } from "react"
import { motion, useReducedMotion } from "framer-motion"
import {
  LuArrowDown,
  LuArrowRight,
  LuCheck,
  LuKeyRound,
  LuLockKeyhole,
  LuUser,
} from "react-icons/lu"
import { useTranslation } from "react-i18next"
import { useStepCycle } from "@/hooks/use-step-cycle"
import { cn } from "@/lib/utils"

const keys = ["prod", "lab"] as const
type ApiKey = (typeof keys)[number]
type Scope = "all" | ApiKey

const models = ["GPT-4o mini", "DeepSeek", "YandexGPT"] as const
type Model = (typeof models)[number]

interface ModelUsage {
  hourlyTokens: number[]
  dailyRubles: number
}

// Each entry is a model granted to the key, with a sample day of usage.
const keyModels: Record<ApiKey, Partial<Record<Model, ModelUsage>>> = {
  prod: {
    "GPT-4o mini": {
      hourlyTokens: [
        348, 284, 264, 240, 264, 420, 636, 992, 1644, 1844, 1552, 1448, 2092,
        2296, 1732, 1400, 1488, 1792, 1556, 1232, 1080, 816, 612, 540,
      ],
      dailyRubles: 3,
    },
    DeepSeek: {
      hourlyTokens: [
        160, 148, 124, 112, 132, 168, 324, 420, 688, 736, 576, 736, 864, 952,
        772, 644, 688, 832, 656, 504, 448, 352, 284, 208,
      ],
      dailyRubles: 1,
    },
  },
  lab: {
    DeepSeek: {
      hourlyTokens: [
        112, 84, 92, 100, 84, 124, 176, 236, 260, 432, 616, 820, 648, 496, 684,
        900, 1016, 844, 552, 436, 348, 228, 168, 132,
      ],
      dailyRubles: 1,
    },
    "YandexGPT": {
      hourlyTokens: [
        60, 52, 44, 36, 52, 96, 104, 124, 148, 252, 312, 456, 352, 264, 440,
        528, 596, 504, 352, 256, 180, 128, 88, 72,
      ],
      dailyRubles: 1,
    },
  },
}

const members = [
  { id: "anna", key: "prod", startRoute: 1 },
  { id: "lev", key: "prod", startRoute: 0 },
  { id: "ira", key: "lab", startRoute: 1 },
] as const satisfies readonly { id: string; key: ApiKey; startRoute: number }[]

const hourlyTotals = Object.fromEntries(
  keys.map((key) => [
    key,
    Array.from({ length: 24 }, (_, hour) =>
      Object.values(keyModels[key]).reduce(
        (sum, usage) => sum + usage.hourlyTokens[hour],
        0,
      ),
    ),
  ]),
) as Record<ApiKey, number[]>

const TICK_MS = 1200
const ROUTING_START = 3
const TELEMETRY_START = 7
const ANALYSIS_START = 9
const CYCLE_LENGTH = 12
type PanelState = "pending" | "active" | "done"

const ink = {
  prod: "text-teal-700 dark:text-teal-300",
  lab: "text-orange",
}
const tint = {
  prod: "border-teal-600/30 bg-teal-500/[0.08]",
  lab: "border-orange/30 bg-orange/[0.09]",
}
const memberFace = {
  prod: {
    card: "border-teal-500/30 dark:border-teal-400/25",
    live: "border-teal-500/45 bg-teal-500/[0.05] dark:border-teal-400/40",
    icon: "border-teal-500/25 bg-teal-500/[0.06] text-teal-700 dark:text-teal-300",
    iconLive: "border-teal-500/35 bg-teal-500/10 text-teal-700 dark:text-teal-300",
    dot: "bg-teal-500 dark:bg-teal-400",
    dotLive: "bg-teal-600 motion-safe:animate-pulse dark:bg-teal-400",
  },
  lab: {
    card: "border-orange/35 dark:border-orange/30",
    live: "border-orange/50 bg-orange/[0.05] dark:border-orange/45",
    icon: "border-orange/25 bg-orange/[0.08] text-orange",
    iconLive: "border-orange/35 bg-orange/10 text-orange",
    dot: "bg-orange",
    dotLive: "bg-orange motion-safe:animate-pulse",
  },
} as const
const useDemoText = () =>
  useTranslation(undefined, { keyPrefix: "ai-api-demo" })

function Panel({
  title,
  meta,
  state,
  tone = "teal",
  children,
}: {
  title: string
  meta: string
  state: PanelState
  tone?: "amber" | "teal"
  children: ReactNode
}) {
  const active = state === "active"
  const color = tone === "amber" ? ink.lab : ink.prod
  return (
    <section
      aria-current={active ? "step" : undefined}
      className={cn(
        "bg-card flex h-[326px] w-full max-w-[340px] min-w-0 flex-col rounded-lg border p-3.5 shadow-sm motion-safe:transition-[border-color,box-shadow] motion-safe:duration-300 lg:max-w-none lg:flex-1",
        active &&
          (tone === "amber"
            ? "border-orange/55 ring-1 ring-orange/15"
            : "border-teal-500/55 ring-1 ring-teal-500/15"),
      )}
    >
      <header className="border-border/75 flex h-8 shrink-0 items-center justify-between gap-1 border-b pb-2">
        <h2 className="flex items-center gap-1.5 text-[11px] leading-tight">
          <span
            aria-hidden="true"
            className={cn("text-muted-foreground text-[10px]", active && color)}
          >
            {state === "pending" ? "[ ]" : "[x]"}
          </span>
          <span className="uppercase">{title}</span>
        </h2>
        <span
          className={cn(
            "flex shrink-0 items-center gap-1 text-[10px] whitespace-nowrap uppercase transition-colors duration-300",
            active ? color : "text-muted-foreground",
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "size-1 rounded-full transition-colors duration-300",
              active
                ? tone === "amber"
                  ? "bg-orange motion-safe:animate-pulse"
                  : "bg-teal-600 motion-safe:animate-pulse dark:bg-teal-400"
                : "bg-border",
            )}
          />
          {meta}
        </span>
      </header>
      {children}
    </section>
  )
}

function MemberNode({
  name,
  apiKey,
  active,
  ready,
  dimmed,
  delay,
  className,
}: {
  name: string
  apiKey: ApiKey
  active: boolean
  ready: boolean
  dimmed: boolean
  delay: number
  className?: string
}) {
  const idle = dimmed || (!active && !ready)
  const face = memberFace[apiKey]
  return (
    <motion.span
      className={cn(
        "bg-card flex h-9 min-w-0 flex-1 items-center gap-1 rounded-md border px-1.5 transition-[border-color,color,background-color] duration-300",
        idle ? "border-border/80" : active ? face.live : face.card,
        className,
      )}
      initial={false}
      animate={
        active
          ? { opacity: [0.65, 1], y: [2, 0] }
          : { opacity: dimmed ? 0.55 : 1, y: 0 }
      }
      transition={{ duration: 0.4, delay: delay / 1000, ease: "easeOut" }}
    >
      <span
        className={cn(
          "flex size-5 shrink-0 items-center justify-center rounded border transition-colors duration-300",
          idle
            ? "border-border/70 bg-muted/40 text-muted-foreground"
            : active
              ? face.iconLive
              : face.icon,
        )}
      >
        <LuUser className="size-3" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1 leading-tight">
        <span className="text-foreground block truncate text-[10px] font-semibold">
          {name}
        </span>
        <span
          className={cn(
            "block truncate text-[9px]",
            idle ? "text-muted-foreground" : ink[apiKey],
          )}
        >
          {apiKey}
        </span>
      </span>
      <span
        className={cn(
          "size-1 shrink-0 rounded-full transition-colors duration-300",
          idle ? "bg-border" : active ? face.dotLive : face.dot,
        )}
        style={{ animationDelay: `${delay}ms` }}
      />
    </motion.span>
  )
}

function Access({
  tick,
  scope,
  onScope,
}: {
  tick: number
  scope: Scope
  onScope: (scope: Scope) => void
}) {
  const { t } = useDemoText()
  return (
    <Panel
      title={t("access")}
      state={tick < ROUTING_START ? "active" : "done"}
      meta={t("keysMeta", {
        count: Math.min(tick, keys.length),
        total: keys.length,
      })}
    >
      <table className="mt-3.5 w-full table-fixed border-separate border-spacing-0 text-[11px]">
        <caption className="sr-only">{t("access")}</caption>
        <thead>
          <tr>
            <th
              scope="col"
              className="text-muted-foreground w-[44%] border-b pb-2 text-left align-middle font-medium"
            >
              {t("models")}
            </th>
            {keys.map((key) => (
              <th
                key={key}
                scope="col"
                className={cn("border-b pb-2 text-center font-medium", ink[key])}
              >
                <button
                  type="button"
                  aria-pressed={scope === key}
                  aria-label={t("selectKey", { key })}
                  onClick={() => onScope(scope === key ? "all" : key)}
                  className={cn(
                    "hover:bg-muted inline-flex min-h-6 items-center gap-1 rounded px-2 focus-visible:outline-2",
                    scope === key && tint[key],
                  )}
                >
                  <LuKeyRound className="size-3" />
                  {key}
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {models.map((model, row) => (
            <tr key={model}>
              <th
                scope="row"
                className={cn(
                  "h-[34px] text-left font-medium",
                  row < models.length - 1 && "border-border/65 border-b",
                )}
              >
                {model}
              </th>
              {keys.map((key, index) => {
                const assigned = tick > index
                const allowed = !!keyModels[key][model]
                return (
                  <td
                    key={key}
                    className={cn(
                      "text-center",
                      row < models.length - 1 && "border-border/65 border-b",
                      scope === key && "bg-muted/55",
                    )}
                  >
                    <motion.span
                      key={String(assigned)}
                      initial={
                        tick < ROUTING_START && assigned
                          ? { opacity: 0.2, scale: 0.75 }
                          : false
                      }
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3 }}
                      className={cn(
                        "inline-flex h-5 w-7 items-center justify-center rounded align-middle",
                        assigned && allowed
                          ? [ink[key], tint[key]]
                          : "text-muted-foreground/65",
                      )}
                    >
                      {!assigned ? (
                        <span aria-hidden="true">—</span>
                      ) : allowed ? (
                        <LuCheck className="size-3.5" />
                      ) : (
                        <LuLockKeyhole className="size-3" />
                      )}
                      <span className="sr-only">
                        {t(
                          !assigned
                            ? "assignKeys"
                            : allowed
                              ? "allowed"
                              : "locked",
                        )}
                      </span>
                    </motion.span>
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-auto mb-3.5 flex gap-1.5">
        {members.map(({ id, key }, index) => {
          const keyIndex = keys.indexOf(key)
          return (
            <MemberNode
              key={id}
              name={t(id)}
              apiKey={key}
              active={tick === keyIndex + 1}
              ready={tick > keyIndex + 1}
              dimmed={scope !== "all" && scope !== key}
              delay={index * 110}
            />
          )
        })}
      </div>
      <div className="border-border/60 flex h-10 items-center justify-between border-t pt-2 text-[10px]">
        <span
          className={cn(
            "truncate transition-colors duration-500",
            tick < ROUTING_START ? "text-foreground" : "text-muted-foreground",
          )}
        >
          {t("envFooterLeft")}
        </span>
        <span
          className={cn(
            "truncate text-right transition-colors duration-500",
            tick < ROUTING_START ? "text-foreground" : "text-muted-foreground",
          )}
        >
          {t("envFooterRight")}
        </span>
      </div>
    </Panel>
  )
}

const rowY = (index: number) => 21 + 48 * index
function Gateway({ scope, tick }: { scope: Scope; tick: number }) {
  const { t } = useDemoText()
  const waiting = tick < ROUTING_START
  const routing = !waiting && tick < TELEMETRY_START
  const frame = tick >= ROUTING_START + 2 && tick < CYCLE_LENGTH ? 1 : 0
  const streams = members.map(({ id, key, startRoute }, index) => {
    const allowed = models.filter((model) => keyModels[key][model])
    const model = allowed[(frame + startRoute) % allowed.length]
    const from = rowY(index)
    const to = rowY(models.indexOf(model))
    return {
      id,
      key,
      model,
      from,
      to,
      visible: scope === "all" || scope === key,
      path: `M90 ${from} H116 C146 ${from} 164 ${to} 194 ${to} H218`,
    }
  })
  // Draw highlighted routes last when two requests share an output port.
  const paths = streams.toSorted(
    (a, b) => Number(a.visible) - Number(b.visible),
  )
  const routeStep = tick - ROUTING_START
  const routeProgress =
    tick < ROUTING_START
      ? "0%"
      : routeStep >= 2
        ? "100%"
        : `${33 * (routeStep + 1)}%`
  return (
    <Panel
      title={t("routing")}
      state={tick < ROUTING_START ? "pending" : routing ? "active" : "done"}
      meta={t("streamsMeta", {
        count: waiting ? 0 : streams.filter((s) => s.visible).length,
      })}
    >
      <ul className="sr-only">
        {streams
          .filter((s) => s.visible)
          .map((s) => (
            <li key={s.id}>
              {t("routeDescription", {
                member: t(s.id),
                key: s.key,
                model: s.model,
              })}
            </li>
          ))}
      </ul>
      <div aria-hidden="true" className="relative mt-3 h-[178px]">
        <div className="bg-muted/35 border-border absolute inset-y-0 left-[39%] w-[27%] rounded-lg border">
          <div className="text-foreground flex h-full flex-col items-center justify-between py-2 text-center text-[10px] font-semibold">
            <span>{t("gateway")}</span>
            <span>{t("assembly")}</span>
          </div>
        </div>
        <div className="absolute inset-x-0 inset-y-5">
          <svg
            aria-hidden="true"
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 300 138"
            preserveAspectRatio="none"
            fill="none"
            strokeLinecap="round"
          >
            {paths.map(({ id, key, path, visible }, index) => (
              <g
                key={id}
                className={
                  visible && !waiting ? ink[key] : "text-muted-foreground/25"
                }
              >
                <path
                  d={path}
                  stroke="var(--card)"
                  strokeWidth="3"
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  d={path}
                  stroke="currentColor"
                  strokeWidth="1"
                  vectorEffect="non-scaling-stroke"
                />
                {visible && routing && (
                  <motion.path
                    key={frame}
                    d={path}
                    stroke="currentColor"
                    strokeWidth="1.6"
                    vectorEffect="non-scaling-stroke"
                    initial={{ pathLength: 0.065, pathOffset: 0, opacity: 0 }}
                    animate={{ pathOffset: 0.93, opacity: [0, 1, 1, 0] }}
                    transition={{
                      duration: 0.95,
                      delay: index * 0.08,
                      repeat: 1,
                      repeatDelay: 0.12,
                      ease: "easeInOut",
                    }}
                  />
                )}
              </g>
            ))}
            {streams.map(({ id, key, from, visible }) => (
              <circle
                key={id}
                cx="106"
                cy={from}
                r="2.4"
                fill="var(--card)"
                stroke="currentColor"
                strokeWidth="1.3"
                className={
                  visible && !waiting ? ink[key] : "text-muted-foreground/35"
                }
              />
            ))}
            {models.map((model, index) => (
              <circle
                key={model}
                cx="206"
                cy={rowY(index)}
                r="2.4"
                fill="var(--card)"
                stroke="currentColor"
                strokeWidth="1.3"
                className={
                  !waiting &&
                  streams.some((s) => s.visible && s.model === model)
                    ? "text-foreground/75"
                    : "text-muted-foreground/30"
                }
              />
            ))}
          </svg>
          {streams.map(({ id, key, from, visible }, index) => (
            <div
              key={id}
              style={{ top: `${(100 * from) / 138}%` }}
              className="absolute left-0 w-[30%] -translate-y-1/2"
            >
              <MemberNode
                name={t(id)}
                apiKey={key}
                active={routing && visible}
                ready={!waiting && visible}
                dimmed={!visible}
                delay={index * 110}
                className="w-full"
              />
            </div>
          ))}
          {models.map((model, index) => {
            const linked =
              !waiting && streams.some((s) => s.visible && s.model === model)
            return (
              <span
                key={model}
                style={{ top: `${(100 * rowY(index)) / 138}%` }}
                className={cn(
                  "bg-card absolute right-0 flex h-7 w-[27%] -translate-y-1/2 items-center gap-1 rounded-md border px-1.5 text-[10px] font-semibold",
                  linked
                    ? "border-teal-500/30 dark:border-teal-400/25"
                    : "text-muted-foreground border-border/60",
                )}
              >
                <span className="min-w-0 flex-1 truncate">{model}</span>
                <span
                  className={cn(
                    "size-1 shrink-0 rounded-full",
                    linked
                      ? "bg-teal-500 dark:bg-teal-400"
                      : "bg-border",
                    routing && linked && "motion-safe:animate-pulse",
                  )}
                />
              </span>
            )
          })}
        </div>
      </div>
      <div className="border-border/60 mt-auto border-t pt-2">
        <div className="flex items-center justify-between gap-2 text-[10px]">
          <span
            className={
              routing
                ? "text-teal-700 dark:text-teal-300"
                : "text-foreground"
            }
          >
            {t(
              tick < ROUTING_START
                ? "statusPending"
                : routeStep === 0
                  ? "statusSetup"
                  : routeStep === 1
                    ? "statusScaling"
                    : "statusReady",
            )}
          </span>
          <span className="text-muted-foreground tabular-nums">
            {routeProgress}
          </span>
        </div>
        <div className="bg-muted mt-1.5 h-1 overflow-hidden rounded-full">
          <div
            className={cn(
              "h-full rounded-full transition-[width,background-color] duration-700",
              routing
                ? "bg-teal-600 dark:bg-teal-400"
                : "bg-muted-foreground/45",
            )}
            style={{ width: routeProgress }}
          />
        </div>
        <div
          className={cn(
            "mt-2 flex items-center justify-between text-[10px] transition-colors duration-500",
            routing ? "text-foreground" : "text-muted-foreground",
          )}
        >
          <span>{t("isolatedRuntime")}</span>
          <span>{t("parallelExecution")}</span>
        </div>
      </div>
    </Panel>
  )
}

// Gridlines share the 77px axis column: pt-1, pb-1.5, three 9px labels.
const chartTop = 4 + 9 / 2
const chartBottom = 77 - 6 - 9 / 2
const chartX = (hour: number) => (268 * (hour + 0.5)) / 24
const chartY = (tokens: number) =>
  chartBottom - (tokens / 4000) * (chartBottom - chartTop)
function curve(values: number[]) {
  return values.reduce((path, value, i) => {
    if (i === 0) return `M${chartX(i)} ${chartY(value)}`
    const mid = (chartX(i - 1) + chartX(i)) / 2
    return `${path} C${mid} ${chartY(values[i - 1])} ${mid} ${chartY(value)} ${chartX(i)} ${chartY(value)}`
  }, "")
}

function TrafficChart({
  scope,
  collecting,
  waiting,
}: {
  scope: Scope
  collecting: boolean
  waiting: boolean
}) {
  const { t } = useDemoText()
  const gradient = useId()
  return (
    <div
      role="img"
      aria-label={
        scope === "all" ? t("chartLabel") : t("chartKey", { key: scope })
      }
      className="text-muted-foreground mt-1 grid grid-cols-[2.4ch_1fr] gap-x-1.5 text-[9px] leading-none"
    >
      <div className="flex h-[77px] flex-col justify-between pt-1 pb-1.5">
        <span>{t("fourK")}</span>
        <span>{t("twoK")}</span>
        <span>0</span>
      </div>
      <svg
        viewBox="0 0 268 77"
        preserveAspectRatio="none"
        className="h-[77px] w-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          {collecting && (
            <clipPath id={`${gradient}-scan`}>
              <motion.rect
                height="77"
                initial={{ width: 0 }}
                animate={{ width: 268 }}
                transition={{
                  duration:
                    ((ANALYSIS_START - TELEMETRY_START) * TICK_MS) / 1000,
                  ease: "linear",
                }}
              />
            </clipPath>
          )}
          {keys.map((key) => (
            <linearGradient
              key={key}
              id={`${gradient}-${key}`}
              x1="0"
              x2="0"
              y1="0"
              y2="1"
              className={ink[key]}
            >
              <stop stopColor="currentColor" stopOpacity=".23" />
              <stop offset="1" stopColor="currentColor" stopOpacity=".025" />
            </linearGradient>
          ))}
        </defs>
        {[0, 2000, 4000].map((value) => (
          <line
            key={value}
            x1="0"
            x2="268"
            y1={chartY(value)}
            y2={chartY(value)}
            stroke="var(--border)"
            vectorEffect="non-scaling-stroke"
          />
        ))}
        {keys
          .filter((key) => scope === "all" || scope === key)
          .map((key) => {
            const values = hourlyTotals[key]
            const d = curve(values)
            return (
              <g
                key={key}
                className={waiting ? "text-muted-foreground" : ink[key]}
                clipPath={collecting ? `url(#${gradient}-scan)` : undefined}
              >
                <path
                  d={`${d} V${chartY(0)} H${chartX(0)} Z`}
                  fill={waiting ? "none" : `url(#${gradient}-${key})`}
                />
                <path
                  d={d}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.1"
                  vectorEffect="non-scaling-stroke"
                />
                <circle
                  cx={chartX(23)}
                  cy={chartY(values[23])}
                  r="2"
                  fill="currentColor"
                />
              </g>
            )
          })}
      </svg>
      <div className="col-start-2 flex justify-between">
        <span>00:00</span>
        <span>12:00</span>
        <span>24:00</span>
      </div>
    </div>
  )
}

function Telemetry({ scope, tick }: { tick: number; scope: Scope }) {
  const { t, i18n } = useDemoText()
  const collecting = tick >= TELEMETRY_START && tick < ANALYSIS_START
  const analyzing = tick === ANALYSIS_START
  const reportReady = tick >= ANALYSIS_START
  const selectedKeys = keys.filter((key) => scope === "all" || key === scope)
  const formatMoney = new Intl.NumberFormat(i18n.resolvedLanguage, {
    style: "currency",
    currency: "RUB",
    currencyDisplay: "narrowSymbol",
    maximumFractionDigits: 0,
  })
  const totalTokens = selectedKeys.reduce(
    (sum, key) => sum + hourlyTotals[key].reduce((a, b) => a + b, 0),
    0,
  )
  const spend = models.map((model) =>
    selectedKeys.reduce(
      (sum, key) => sum + (keyModels[key][model]?.dailyRubles ?? 0),
      0,
    ),
  )
  const total = spend.reduce((sum, n) => sum + n, 0)
  const tokenSteps = ANALYSIS_START - TELEMETRY_START
  const shownTokens = Math.round(
    totalTokens *
      (tick < TELEMETRY_START
        ? 0
        : tick >= ANALYSIS_START
          ? 1
          : (tick - TELEMETRY_START + 1) / (tokenSteps + 1)),
  )
  const maxModelSpend = Math.max(
    ...models.map((model) =>
      keys.reduce(
        (sum, key) => sum + (keyModels[key][model]?.dailyRubles ?? 0),
        0,
      ),
    ),
  )
  return (
    <Panel
      title={t("telemetry")}
      state={
        tick < TELEMETRY_START
          ? "pending"
          : tick < CYCLE_LENGTH
            ? "active"
            : "done"
      }
      meta={t("tokensMeta", {
        value: shownTokens.toLocaleString(i18n.resolvedLanguage),
      })}
    >
      <div className="flex flex-1 flex-col justify-center gap-4">
        <div
          className={cn(
            "motion-safe:transition-opacity",
            tick < TELEMETRY_START && "opacity-55",
          )}
        >
          <TrafficChart
            scope={scope}
            collecting={collecting}
            waiting={tick < TELEMETRY_START}
          />
        </div>
        <div>
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <span className="text-muted-foreground text-[11px] font-medium">
            {t("spend")}
          </span>
          <strong className="text-muted-foreground text-[13px] font-normal tabular-nums">
            {reportReady ? formatMoney.format(total) : "—"}
          </strong>
        </div>
        {models.map((model, index) => (
          <div
            key={model}
            className="grid h-5 grid-cols-[13ch_minmax(0,1fr)_4ch] items-center gap-2 text-[10px]"
          >
            <span className="text-[11px] font-medium">{model}</span>
            <span className="bg-muted block h-2 overflow-hidden rounded-sm">
              <motion.span
                key={String(analyzing)}
                className="flex h-full origin-left"
                initial={analyzing ? { scaleX: 0 } : false}
                animate={{
                  scaleX: 1,
                  opacity: reportReady ? 1 : 0,
                }}
                transition={{
                  duration: 0.55,
                  delay: analyzing ? index * 0.12 : 0,
                }}
              >
                {selectedKeys.map((key) => (
                  <span
                    key={key}
                    className={cn(
                      "block h-full motion-safe:transition-[width] motion-safe:duration-300",
                      key === "prod"
                        ? "bg-teal-600 dark:bg-teal-400"
                        : "bg-orange",
                    )}
                    style={{
                      width: `${(100 * (keyModels[key][model]?.dailyRubles ?? 0)) / maxModelSpend}%`,
                    }}
                  />
                ))}
              </motion.span>
            </span>
            <span className="text-right tabular-nums">
              {reportReady ? formatMoney.format(spend[index]) : "—"}
            </span>
          </div>
        ))}
        </div>
      </div>
      <div className="border-border/60 mt-auto flex h-10 items-center justify-between border-t pt-2 text-[10px]">
        <span
          className={cn(
            "transition-colors duration-500",
            tick >= TELEMETRY_START && tick < CYCLE_LENGTH
              ? "text-foreground"
              : "text-muted-foreground",
          )}
        >
          {t("systemState")}
        </span>
        <span
          className={cn(
            "transition-colors duration-500",
            tick >= TELEMETRY_START && tick < CYCLE_LENGTH
              ? "text-foreground"
              : "text-muted-foreground",
          )}
        >
          {t("collectMonitor")}
        </span>
      </div>
    </Panel>
  )
}

function Connector({
  active,
  tone,
}: {
  active: boolean
  tone: "amber" | "teal"
}) {
  const activeColor =
    tone === "amber"
      ? "border-orange/45 bg-orange/[0.06] text-orange dark:border-orange/40"
      : "border-teal-500/45 bg-teal-500/[0.06] text-teal-700 dark:border-teal-400/40 dark:text-teal-300"

  return (
    <div className="flex h-8 w-full shrink-0 items-center justify-center lg:h-auto lg:w-8 xl:w-10">
      <motion.span
        className={`bg-card flex size-5 items-center justify-center rounded-md border shadow-sm transition-[border-color,color,background-color] duration-500 ${active ? activeColor : "border-border/80 text-muted-foreground/55"}`}
        initial={false}
        animate={active ? { scale: [1, 1.06, 1] } : { scale: 1 }}
        transition={
          active
            ? { duration: 1.5, repeat: Infinity, ease: "easeInOut" }
            : { duration: 0.2 }
        }
        aria-hidden="true"
      >
        <LuArrowDown className="size-2.5 lg:hidden" />
        <LuArrowRight className="hidden size-2.5 lg:block" />
      </motion.span>
    </div>
  )
}

export function AiApiDemo({ onLoop }: { onLoop?: () => void }) {
  const { t } = useDemoText()
  const [scope, setScope] = useState<Scope>("all")
  const reduceMotion = useReducedMotion()
  const step = useStepCycle(CYCLE_LENGTH, TICK_MS, onLoop)
  const tick = reduceMotion ? CYCLE_LENGTH : step
  return (
    <figure
      className="w-full py-2 font-mono sm:py-6"
      aria-label={t("overview")}
    >
      <div className="flex flex-col items-center justify-center lg:flex-row lg:items-stretch">
        <Access scope={scope} onScope={setScope} tick={tick} />
        <Connector tone="teal" active={tick < ROUTING_START} />
        <Gateway scope={scope} tick={tick} />
        <Connector
          tone="teal"
          active={tick >= ROUTING_START && tick < TELEMETRY_START}
        />
        <Telemetry scope={scope} tick={tick} />
      </div>
    </figure>
  )
}
