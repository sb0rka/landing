import type { ReactNode } from "react"
import { motion, useReducedMotion } from "framer-motion"
import type { IconType } from "react-icons"
import {
  LuArrowDown,
  LuArrowRight,
  LuBot,
  LuCheck,
  LuCode,
  LuCog,
  LuCpu,
  LuDatabase,
  LuFileText,
  LuGauge,
  LuKey,
  LuLayers,
  LuLogs,
  LuNetwork,
  LuShield,
  LuSquareStack,
  LuSquareTerminal,
} from "react-icons/lu"
import { useTranslation } from "react-i18next"
import { useStepCycle } from "@/hooks/use-step-cycle"
import { cn } from "@/lib/utils"

const CARD_CLASS =
  "bg-card relative flex h-[326px] w-full max-w-[340px] flex-col overflow-hidden rounded-lg border p-3.5 shadow-sm transition-[border-color,box-shadow,background-color] duration-500 lg:max-w-none lg:flex-1"

const FONT = {
  root: "text-[10px]",
  header: "text-[10px]",
  body: "text-[10px]",
  caption: "text-[9px]",
} as const

const FLOW_TRANSITION = {
  duration: 1.25,
  ease: "linear" as const,
  repeat: Infinity,
}

const AMBER_CARD_ACTIVE =
  "border-amber-500/50 bg-amber-500/[0.015] ring-1 ring-amber-500/15 dark:border-amber-400/45"
const TEAL_CARD_ACTIVE =
  "border-teal-500/50 bg-teal-500/[0.015] ring-1 ring-teal-500/15 dark:border-teal-400/45"

type Tone = "amber" | "teal"
type PipelinePhase = 0 | 1 | 2

interface PanelHeaderProps {
  title: string
  meta: string
  active: boolean
  checked: boolean
  tone: Tone
  blink?: boolean
}

interface AnimatedRouteProps {
  d: string
  active: boolean
  tone: Tone
  delay?: number
  solid?: boolean
}

interface EnvNodeProps {
  label: string
  hint: string
  icon: IconType
  className: string
  active: boolean
  ready: boolean
  delay: number
  dot?: boolean
}

interface FleetVmProps {
  id: string
  role: string
  hint: string
  icon: IconType
  ready: boolean
  dispatched: boolean
  delay: number
}

const ENV_NODES: Array<
  Pick<EnvNodeProps, "icon" | "className"> & {
    labelKey: string
    hintKey: string
    minCount: number
  }
> = [
  {
    labelKey: "agent-runtime-demo.nodes.model.label",
    hintKey: "agent-runtime-demo.nodes.model.hint",
    icon: LuCpu,
    className: "top-2 left-0 w-[calc(40%-10px)]",
    minCount: 3,
  },
  {
    labelKey: "agent-runtime-demo.nodes.secrets.label",
    hintKey: "agent-runtime-demo.nodes.secrets.hint",
    icon: LuKey,
    className: "top-2 right-0 w-[calc(40%-10px)]",
    minCount: 5,
  },
]

const FLEET_VMS: Array<{ idKey: string; roleKey: string; icon: IconType }> = [
  {
    idKey: "agent-runtime-demo.vms.vm01.id",
    roleKey: "agent-runtime-demo.vms.vm01.role",
    icon: LuCode,
  },
  {
    idKey: "agent-runtime-demo.vms.vm02.id",
    roleKey: "agent-runtime-demo.vms.vm02.role",
    icon: LuSquareTerminal,
  },
  {
    idKey: "agent-runtime-demo.vms.vm03.id",
    roleKey: "agent-runtime-demo.vms.vm03.role",
    icon: LuCog,
  },
  {
    idKey: "agent-runtime-demo.vms.vm04.id",
    roleKey: "agent-runtime-demo.vms.vm04.role",
    icon: LuCode,
  },
  {
    idKey: "agent-runtime-demo.vms.vm05.id",
    roleKey: "agent-runtime-demo.vms.vm05.role",
    icon: LuShield,
  },
  {
    idKey: "agent-runtime-demo.vms.vm06.id",
    roleKey: "agent-runtime-demo.vms.vm06.role",
    icon: LuFileText,
  },
]

const PIPE_SINKS: Array<{ labelKey: string; icon: IconType }> = [
  { labelKey: "agent-runtime-demo.log", icon: LuLogs },
  { labelKey: "agent-runtime-demo.trace", icon: LuGauge },
  { labelKey: "agent-runtime-demo.audit", icon: LuSquareStack },
]

function PanelHeader({
  title,
  meta,
  active,
  checked,
  tone,
  blink = false,
}: PanelHeaderProps) {
  const activeText =
    tone === "amber"
      ? "text-amber-700 dark:text-amber-300"
      : "text-teal-700 dark:text-teal-300"
  const activeDot =
    tone === "amber"
      ? "bg-amber-500 dark:bg-amber-400"
      : "bg-teal-600 dark:bg-teal-400"
  const markerColor = active
    ? `${activeText} motion-safe:animate-pulse`
    : checked
      ? "text-foreground"
      : "text-muted-foreground/50"

  return (
    <div
      className={`border-border/70 text-muted-foreground flex h-8 shrink-0 items-center justify-between gap-1 border-b pb-2 ${FONT.header}`}
    >
      <span className="flex min-w-0 items-center gap-1 font-semibold tracking-[-0.02em]">
        <span
          className={`shrink-0 transition-colors duration-300 ${markerColor}`}
        >
          {checked ? "[x]" : "[ ]"}
        </span>
        <span className="text-foreground truncate">{title}</span>
      </span>
      <span
        className={`flex shrink-0 items-center gap-1 whitespace-nowrap transition-colors duration-300 ${active ? activeText : ""} ${blink ? "motion-safe:animate-pulse" : ""}`}
      >
        <span
          className={`size-1 rounded-full transition-colors duration-300 ${active ? activeDot : "bg-border"} ${active && !blink ? "motion-safe:animate-pulse" : ""}`}
        />
        {meta}
      </span>
    </div>
  )
}

function AnimatedRoute({
  d,
  active,
  tone,
  delay = 0,
  solid = false,
}: AnimatedRouteProps) {
  const activeColor =
    tone === "amber"
      ? "text-amber-500/80 dark:text-amber-400/70"
      : "text-teal-600/75 dark:text-teal-400/70"

  return (
    <motion.path
      d={d}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={solid ? undefined : "3 4"}
      vectorEffect="non-scaling-stroke"
      className={`transition-colors duration-500 ${active ? activeColor : "text-muted-foreground/30"}`}
      initial={false}
      animate={
        active
          ? solid
            ? { pathLength: [0, 1], opacity: [0.35, 1] }
            : { strokeDashoffset: [0, -14] }
          : solid
            ? { pathLength: 1, opacity: 0.65 }
            : { strokeDashoffset: 0 }
      }
      transition={
        active
          ? solid
            ? { duration: 0.8, delay, ease: "easeOut" }
            : { ...FLOW_TRANSITION, delay }
          : { duration: 0.2 }
      }
    />
  )
}

function FlowConnector({ active, tone }: { active: boolean; tone: Tone }) {
  const activeColor =
    tone === "amber"
      ? "border-amber-500/45 bg-amber-500/[0.06] text-amber-700 dark:border-amber-400/40 dark:text-amber-300"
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

function EnvNode({
  label,
  hint,
  icon: Icon,
  className,
  active,
  ready,
  delay,
  dot = true,
}: EnvNodeProps) {
  return (
    <motion.div
      className={cn(
        "bg-card absolute z-10 flex h-9 min-w-0 items-center gap-1.5 rounded-md border px-1.5 transition-[border-color,color,background-color] duration-300",
        active
          ? "border-amber-500/50 bg-amber-500/[0.05] dark:border-amber-400/45"
          : ready
            ? "border-teal-500/30 dark:border-teal-400/25"
            : "border-border/80",
        className,
      )}
      initial={false}
      animate={
        active ? { opacity: [0.65, 1], y: [2, 0] } : { opacity: 1, y: 0 }
      }
      transition={{ duration: 0.4, delay: delay / 1000, ease: "easeOut" }}
    >
      <span
        className={`flex size-5 shrink-0 items-center justify-center rounded border transition-colors duration-300 ${
          active
            ? "border-amber-500/35 bg-amber-500/10 text-amber-700 dark:text-amber-300"
            : ready
              ? "border-teal-500/25 bg-teal-500/[0.06] text-teal-700 dark:text-teal-300"
              : "border-border/70 bg-muted/40 text-foreground"
        }`}
      >
        <Icon className="size-3" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1 leading-tight">
        <span className="text-foreground block truncate font-semibold">
          {label}
        </span>
        <span
          className={`text-muted-foreground block truncate ${FONT.caption}`}
        >
          {hint}
        </span>
      </span>
      {dot ? (
        <span
          className={`size-1 shrink-0 rounded-full transition-colors duration-300 ${
            active
              ? "bg-amber-500 motion-safe:animate-pulse dark:bg-amber-400"
              : ready
                ? "bg-teal-500 dark:bg-teal-400"
                : "bg-border"
          }`}
          style={{ animationDelay: `${delay}ms` }}
        />
      ) : null}
    </motion.div>
  )
}

function RuntimeStat({
  label,
  value,
  icon,
  active,
  ready,
  className,
}: {
  label: string
  value: string
  icon: IconType
  active: boolean
  ready: boolean
  className: string
}) {
  return (
    <EnvNode
      label={value}
      hint={label}
      icon={icon}
      className={cn("relative bottom-auto w-max min-w-0", className)}
      active={active}
      ready={ready}
      delay={0}
      dot={false}
    />
  )
}

function FleetVm({
  id,
  role,
  hint,
  icon: Icon,
  ready,
  dispatched,
  delay,
}: FleetVmProps) {
  return (
    <motion.div
      className={`bg-card relative z-10 flex min-h-0 min-w-0 flex-col justify-center rounded-md border px-1.5 py-1 transition-[border-color,box-shadow,background-color] duration-300 ${
        dispatched
          ? "border-amber-500/50 bg-amber-500/[0.06] shadow-[0_0_16px_rgba(245,158,11,0.18)] dark:border-amber-400/45 dark:shadow-[0_0_16px_rgba(251,191,36,0.12)]"
          : ready
            ? "border-teal-500/40 bg-teal-500/[0.03] dark:border-teal-400/35"
            : "border-border/80"
      }`}
      initial={false}
      animate={
        dispatched
          ? { y: [1, -1, 0], opacity: [0.72, 1], scale: [0.98, 1] }
          : ready
            ? { opacity: [0.75, 1], scale: [0.985, 1] }
            : { y: 0, opacity: 1, scale: 1 }
      }
      transition={{ duration: 0.42, delay: delay / 1000, ease: "easeOut" }}
    >
      <div
        className={`flex items-center justify-between gap-1 leading-none ${FONT.caption}`}
      >
        <span
          className={
            dispatched
              ? "text-amber-700 dark:text-amber-300"
              : "text-muted-foreground"
          }
        >
          {id}
        </span>
        <span
          className={`size-1 rounded-full ${
            dispatched
              ? "bg-amber-500 motion-safe:animate-pulse dark:bg-amber-400"
              : ready
                ? "bg-teal-600 dark:bg-teal-400"
                : "bg-border"
          }`}
          style={{ animationDelay: `${delay}ms` }}
        />
      </div>
      <div className="mt-1 flex min-w-0 items-center gap-1.5">
        <span
          className={`flex size-5 shrink-0 items-center justify-center rounded border ${
            dispatched
              ? "border-amber-500/35 bg-amber-500/10 text-amber-700 dark:text-amber-300"
              : ready
                ? "border-teal-500/25 bg-teal-500/[0.06] text-teal-700 dark:text-teal-300"
                : "border-border/70 bg-muted/40 text-foreground"
          }`}
        >
          <Icon className="size-3" aria-hidden="true" />
        </span>
        <span className="min-w-0 leading-tight">
          <span className="text-foreground block truncate font-semibold">
            {role}
          </span>
          <span
            className={`text-muted-foreground block truncate ${FONT.caption}`}
          >
            {hint}
          </span>
        </span>
      </div>
    </motion.div>
  )
}

function TelemetryNode({
  label,
  icon: Icon,
  active,
  complete = false,
  compact = false,
}: {
  label: string
  icon: IconType
  active: boolean
  complete?: boolean
  compact?: boolean
}) {
  return (
    <motion.div
      className={`bg-card flex min-w-0 items-center rounded-md border transition-[border-color,background-color,box-shadow] duration-300 ${
        compact ? "h-full gap-1 px-1.5" : "h-10 w-full gap-1 px-1.5"
      } ${
        complete
          ? "border-teal-500/45 bg-teal-500/[0.05] shadow-[0_0_12px_rgba(20,184,166,0.12)] dark:border-teal-400/40"
          : active
            ? "border-teal-500/35 bg-teal-500/[0.025] dark:border-teal-400/30"
            : "border-border/80"
      }`}
      initial={false}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      <span
        className={`flex shrink-0 items-center justify-center rounded border ${
          compact ? "size-3.5" : "size-4"
        } ${
          active || complete
            ? "border-teal-500/30 bg-teal-500/[0.08] text-teal-700 dark:text-teal-300"
            : "border-border/70 bg-muted/40 text-foreground"
        }`}
      >
        <Icon className={compact ? "size-2" : "size-2.5"} aria-hidden="true" />
      </span>
      <span className="text-foreground min-w-0 truncate font-semibold">
        {label}
      </span>
      <span
        className={`ml-auto size-1 shrink-0 rounded-full ${
          active || complete
            ? "bg-teal-500 dark:bg-teal-400"
            : "bg-border"
        }`}
      />
    </motion.div>
  )
}

function PipelineCell({
  kind,
  phase,
  enabled,
  bare = false,
}: {
  kind: PipelinePhase
  phase: PipelinePhase
  enabled: boolean
  bare?: boolean
}) {
  const active = enabled && phase === kind
  const complete = enabled && (phase > kind || (kind === 2 && phase === 2))

  let content: ReactNode
  if (kind === 0) {
    content = (
      <span className="flex items-center gap-1">
        <span
          className={`size-1.5 rounded-full ${active ? "bg-teal-600 motion-safe:animate-pulse dark:bg-teal-400" : complete ? "bg-teal-500/70 dark:bg-teal-400/70" : "border-muted-foreground/40 border border-dashed"}`}
        />
        <span
          className={`h-0.5 w-3 rounded-full transition-colors duration-300 ${
            active
              ? "bg-teal-600 motion-safe:animate-pulse dark:bg-teal-400"
              : complete
                ? "bg-teal-500/70 dark:bg-teal-400/70"
                : "bg-muted-foreground/25"
          }`}
        />
      </span>
    )
  } else if (kind === 1) {
    content = (
      <span className="flex w-[calc(75%+12px)] -ml-3 items-center gap-1">
        <LuDatabase
          className={`size-2.5 shrink-0 ${active ? "text-amber-700 dark:text-amber-300" : complete ? "text-teal-600 dark:text-teal-400" : "text-muted-foreground/45"}`}
          aria-hidden="true"
        />
        <span className="bg-muted h-0.5 min-w-0 flex-1 overflow-hidden rounded-full">
          <span
            className={`block h-full rounded-full transition-[width,background-color] duration-500 ${active ? "bg-amber-500 dark:bg-amber-400" : complete ? "bg-teal-600 dark:bg-teal-400" : "bg-muted-foreground/30"}`}
            style={{ width: complete ? "100%" : active ? "68%" : "16%" }}
          />
        </span>
        <span
          className={`size-1.5 shrink-0 rounded-full ${active ? "bg-amber-500 motion-safe:animate-pulse dark:bg-amber-400" : complete ? "bg-teal-500/70 dark:bg-teal-400/70" : "border-muted-foreground/40 border border-dashed"}`}
        />
      </span>
    )
  } else {
    content = (
      <LuCheck
        className={`size-3 ${active ? "text-amber-700 dark:text-amber-300" : complete ? "text-teal-700 dark:text-teal-300" : "text-muted-foreground/35"}`}
        aria-hidden="true"
      />
    )
  }

  return (
    <motion.div
      className={`flex items-center ${
        bare ? "h-full justify-end" : "mr-1 h-7 justify-start"
      }`}
      initial={false}
      animate={
        !bare && active
          ? { y: [1, -1, 0], scale: [0.97, 1] }
          : { y: 0, scale: 1 }
      }
      transition={{ duration: 0.36, ease: "easeOut" }}
    >
      {content}
    </motion.div>
  )
}

interface Props {
  onLoop?: () => void
}

export function AgentRuntimeDemo({ onLoop }: Props) {
  const { t } = useTranslation()
  const reduceMotion = useReducedMotion()
  const timeline = useStepCycle(12, 1200, onLoop)

  const activeStage = reduceMotion
    ? -1
    : timeline < 3
      ? 0
      : timeline < 6
        ? 1
        : 2
  const stageTick = timeline % 3
  const pipeTick = Math.max(0, timeline - 6)
  const envActive = activeStage === 0
  const orchActive = activeStage === 1
  const routeClass = orchActive
    ? "route-dash text-teal-600/75 dark:text-teal-400/70"
    : "text-muted-foreground/30"
  const telActive = activeStage === 2
  const checkedStageCount = activeStage < 0 ? 3 : activeStage + 1

  const envAssembled =
    activeStage < 0 || activeStage > 0
      ? 5
      : stageTick === 0
        ? 2
        : stageTick === 1
          ? 3
          : 5
  const activeVmCount =
    activeStage < 0 || activeStage > 1
      ? 6
      : activeStage < 1
        ? 0
        : (stageTick + 1) * 2

  const rowPhases = [0, 1, 2].map((row) => {
    if (activeStage < 0) return 2 as PipelinePhase
    if (!telActive) return 0 as PipelinePhase
    return Math.min(2, Math.max(0, pipeTick - row)) as PipelinePhase
  })
  const orchStatus =
    activeStage < 1
      ? t("agent-runtime-demo.statusPending")
      : activeStage > 1 || stageTick === 2
        ? t("agent-runtime-demo.statusReady")
        : t("agent-runtime-demo.statusScaling")
  const orchProgress =
    activeStage < 1
      ? "0%"
      : activeStage > 1
        ? "100%"
        : `${34 + stageTick * 33}%`

  return (
    <figure
      className={`w-full py-2 font-mono select-none sm:py-6 ${FONT.root}`}
      role="img"
      aria-label={t("agent-runtime-demo.ariaLabel")}
    >
      <div
        className="flex w-full flex-col items-center justify-center lg:flex-row lg:items-stretch"
        aria-hidden="true"
      >
        <div
          className={`${CARD_CLASS} ${envActive ? AMBER_CARD_ACTIVE : "border-border"}`}
        >
          <PanelHeader
            title={t("agent-runtime-demo.envTitle")}
            meta={
              envActive
                ? t("agent-runtime-demo.envMetaProgress", {
                    count: envAssembled,
                  })
                : t("agent-runtime-demo.envMeta")
            }
            active={envActive}
            checked={checkedStageCount > 0}
            tone="amber"
          />

          <div className="relative mt-2 h-[188px] shrink-0">
            <svg
              className="absolute inset-0 h-full w-full"
              viewBox="0 0 260 188"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <AnimatedRoute
                d="M130 64V54 M52 44V54H208V44 M130 120V136 M43 136V152 M130 136V152 M217 136V152 M43 136H217"
                active={envActive}
                tone="amber"
              />
            </svg>

            {ENV_NODES.map((node, index) => {
              const ready = envAssembled >= node.minCount
              const active = envActive && envAssembled === node.minCount

              return (
                <EnvNode
                  key={node.labelKey}
                  icon={node.icon}
                  className={node.className}
                  label={t(node.labelKey)}
                  hint={t(node.hintKey)}
                  active={active}
                  ready={ready}
                  delay={(index % 2) * 90}
                  dot={false}
                />
              )
            })}

            <motion.div
              className={`pointer-events-none absolute top-[60px] left-[27%] z-0 h-14 w-[46%] rounded-full bg-sky-400/20 blur-2xl transition-opacity duration-500 dark:bg-sky-300/10 ${envActive ? "opacity-100" : "opacity-40"}`}
              aria-hidden="true"
            />

            <motion.div
              className={`bg-card absolute top-[64px] left-[27%] z-20 flex h-[56px] w-[46%] min-w-0 flex-col justify-center rounded-lg border px-2 transition-[border-color,box-shadow,background-color] duration-500 ${
                envActive
                  ? "border-sky-400/60 bg-sky-400/[0.07] shadow-[0_0_16px_rgba(56,189,248,0.2)] dark:border-sky-300/50 dark:shadow-[0_0_16px_rgba(56,189,248,0.14)]"
                  : "border-sky-400/40 bg-sky-400/[0.04] dark:border-sky-300/30"
              }`}
              initial={false}
              animate={
                envActive
                  ? { scale: [0.985, 1.015, 1], opacity: [0.85, 1] }
                  : { scale: 1, opacity: 1 }
              }
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <div className="flex items-center gap-1.5">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-md border border-sky-400/40 bg-sky-400/10 text-sky-700 dark:border-sky-300/35 dark:text-sky-300">
                  <LuBot className="size-3.5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1 leading-tight">
                  <span className="block truncate font-semibold text-sky-700 dark:text-sky-300">
                    {t("agent-runtime-demo.agentId")}
                  </span>
                  <span
                    className={`text-muted-foreground block truncate ${FONT.caption}`}
                  >
                    {t("agent-runtime-demo.sessionId")}
                  </span>
                </span>
                <span
                  className={`size-1 shrink-0 rounded-full ${
                    envActive
                      ? "bg-sky-500 motion-safe:animate-pulse dark:bg-sky-400"
                      : activeStage > 0 || activeStage < 0
                        ? "bg-sky-500 dark:bg-sky-400"
                        : "bg-border"
                  }`}
                />
              </div>
            </motion.div>

            <div className="absolute inset-x-0 bottom-0 grid h-9 grid-cols-3">
              <RuntimeStat
                label={t("agent-runtime-demo.stats.resources.label")}
                value={t("agent-runtime-demo.stats.resources.value")}
                icon={LuCpu}
                ready={envAssembled >= 2}
                active={envActive && stageTick === 0}
                className="justify-self-center"
              />
              <RuntimeStat
                label={t("agent-runtime-demo.stats.storage.label")}
                value={t("agent-runtime-demo.stats.storage.value")}
                icon={LuDatabase}
                ready={envAssembled >= 2}
                active={envActive && stageTick === 0}
                className="justify-self-center"
              />
              <RuntimeStat
                label={t("agent-runtime-demo.stats.integrations.label")}
                value={t("agent-runtime-demo.stats.integrations.value")}
                icon={LuLayers}
                ready={envAssembled >= 5}
                active={envActive && stageTick === 2}
                className="justify-self-center"
              />
            </div>
          </div>

          <div
            className={`border-border/60 mt-auto flex h-10 items-center justify-between border-t pt-2 ${FONT.body}`}
          >
            <span className="text-muted-foreground truncate">
              {t("agent-runtime-demo.envFooterLeft")}
            </span>
            <span
              className={`truncate text-right ${
                envActive
                  ? "text-teal-700 dark:text-teal-300"
                  : "text-foreground"
              }`}
            >
              {t("agent-runtime-demo.envFooterRight")}
            </span>
          </div>
        </div>

        <FlowConnector active={envActive} tone="amber" />

        <div
          className={`${CARD_CLASS} ${orchActive ? TEAL_CARD_ACTIVE : "border-border"}`}
        >
          <PanelHeader
            title={t("agent-runtime-demo.orchTitle")}
            meta={t("agent-runtime-demo.orchMeta", { count: activeVmCount })}
            active={orchActive}
            checked={checkedStageCount > 1}
            tone="teal"
          />

          <div className="relative mt-2 h-[196px] shrink-0">
            <svg
              className="absolute inset-0 z-0 h-full w-full"
              viewBox="0 0 260 196"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
            <path
              d="M130 42V63 M45 63V84 M130 63V84 M215 63V84 M45 63H215"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="3 4"
              vectorEffect="non-scaling-stroke"
              className={`transition-colors duration-500 ${routeClass}`}
            />
            {["M45 131V143", "M130 131V143", "M215 131V143"].map((d) => (
              <path
                key={d}
                d={d}
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="3 4"
                vectorEffect="non-scaling-stroke"
                className={`transition-colors duration-500 ${routeClass}`}
              />
            ))}
            </svg>

            <div
              className={`pointer-events-none absolute top-0 left-1/2 z-0 h-[42px] w-[54%] -translate-x-1/2 rounded-full bg-sky-400/20 blur-2xl transition-opacity duration-500 dark:bg-sky-300/10 ${orchActive ? "opacity-100" : "opacity-40"}`}
              aria-hidden="true"
            />

            <div
              className={`bg-card absolute top-0 left-1/2 z-20 flex h-[42px] w-[54%] -translate-x-1/2 items-center gap-1.5 rounded-md border px-2 transition-[border-color,box-shadow,background-color] duration-500 ${
                orchActive
                  ? "border-sky-400/60 bg-sky-400/[0.07] shadow-[0_0_16px_rgba(56,189,248,0.2)] dark:border-sky-300/50 dark:shadow-[0_0_16px_rgba(56,189,248,0.14)]"
                  : "border-sky-400/40 bg-sky-400/[0.04] dark:border-sky-300/30"
              }`}
            >
              <span className="flex size-6 shrink-0 items-center justify-center rounded border border-sky-400/40 bg-sky-400/10 text-sky-700 dark:border-sky-300/35 dark:text-sky-300">
                <LuNetwork className="size-3.5" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1 leading-tight">
                <span className="block truncate font-semibold text-sky-700 dark:text-sky-300">
                  {t("agent-runtime-demo.controlPlane")}
                </span>
                <span
                  className={`text-muted-foreground block truncate ${FONT.caption}`}
                >
                  {t("agent-runtime-demo.controlPlaneHint")}
                </span>
              </span>
              <span
                className={`size-1 shrink-0 rounded-full ${
                  orchActive
                    ? "bg-sky-500 motion-safe:animate-pulse dark:bg-sky-400"
                    : activeStage > 1 || activeStage < 0
                      ? "bg-sky-500 dark:bg-sky-400"
                      : "bg-border"
                }`}
              />
            </div>

            <div
              className={`absolute inset-x-0 top-[74px] bottom-0 grid grid-cols-3 grid-rows-2 gap-x-1.5 gap-y-3 rounded-md p-1.5 pt-2.5 transition-[background-color] duration-500 ${
                orchActive ? "bg-teal-500/[0.018]" : ""
              }`}
            >
              {FLEET_VMS.map((vm, index) => {
                const column = index % 3
                const ready =
                  activeStage < 0 ||
                  activeStage > 1 ||
                  (orchActive && column <= stageTick)
                const dispatched = orchActive && column === stageTick

                return (
                  <FleetVm
                    key={vm.idKey}
                    id={t(vm.idKey)}
                    role={t(vm.roleKey)}
                    hint={t("agent-runtime-demo.isolatedMicroVm")}
                    icon={vm.icon}
                    ready={ready}
                    dispatched={dispatched}
                    delay={(index > 2 ? 80 : 0) + column * 70}
                  />
                )
              })}
            </div>
          </div>

          <div className="border-border/60 mt-auto border-t pt-2">
            <div
              className={`flex items-center justify-between gap-2 ${FONT.body}`}
            >
              <span
                className={
                  orchActive
                    ? "text-teal-700 dark:text-teal-300"
                    : "text-foreground"
                }
              >
                {orchStatus}
              </span>
              <span className="text-muted-foreground tabular-nums">
                {orchProgress}
              </span>
            </div>
            <div className="bg-muted mt-1.5 h-1 overflow-hidden rounded-full">
              <div
                className={`h-full rounded-full transition-[width,background-color] duration-700 ${orchActive ? "bg-teal-600 dark:bg-teal-400" : "bg-muted-foreground/45"}`}
                style={{ width: orchProgress }}
              />
            </div>
            <div
              className={`text-muted-foreground mt-2 flex items-center justify-between ${FONT.body}`}
            >
              <span>{t("agent-runtime-demo.isolatedRuntime")}</span>
              <span>{t("agent-runtime-demo.parallelExecution")}</span>
            </div>
          </div>
        </div>

        <FlowConnector active={orchActive} tone="teal" />

        <div
          className={`${CARD_CLASS} ${telActive ? TEAL_CARD_ACTIVE : "border-border"}`}
        >
          <PanelHeader
            title={t("agent-runtime-demo.telTitle")}
            meta={t("agent-runtime-demo.telMetaProgress")}
            blink
            active={telActive}
            checked={checkedStageCount > 2}
            tone="teal"
          />

          <div className="relative isolate mt-3 h-[190px] shrink-0">
            <svg
              className="absolute inset-0 z-0 h-full w-full"
              viewBox="0 0 260 190"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M71 14H99 M71 46H99 M71 79H99 M71 111H99 M71 143H99 M71 176H99"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="3 4"
                vectorEffect="non-scaling-stroke"
                className={`transition-colors duration-500 ${telActive ? "route-dash text-teal-600/75 dark:text-teal-400/70" : "text-muted-foreground/30"}`}
              />
              <path
                d="M156 95H166 M166 32V158 M156 32H177 M166 95H177 M156 158H177"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="3 4"
                vectorEffect="non-scaling-stroke"
                className={`transition-colors duration-500 ${telActive ? "route-dash text-teal-600/75 dark:text-teal-400/70" : "text-muted-foreground/30"}`}
              />
            </svg>

            <div className="absolute inset-y-0 left-1.5 z-10 grid w-[25%] grid-rows-6 gap-1">
              {FLEET_VMS.map((vm) => (
                <TelemetryNode
                  key={vm.idKey}
                  label={t(vm.idKey)}
                  icon={vm.icon}
                  active={telActive}
                  compact
                />
              ))}
            </div>

            <div
              className="absolute inset-y-0 left-[30%] z-10 w-[36%] overflow-hidden"
            >
              <div className="absolute inset-y-0 left-0 grid w-[42%] grid-rows-6 gap-1">
                {FLEET_VMS.map((vm, index) => (
                  <PipelineCell
                    key={vm.idKey}
                    kind={0}
                    phase={rowPhases[Math.floor(index / 2)]}
                    enabled={telActive || activeStage < 0}
                    bare
                  />
                ))}
              </div>
              <div className="absolute inset-y-0 right-0 left-[42%] grid grid-rows-3">
                {rowPhases.map((phase, row) => (
                  <div key={row} className="flex items-center">
                    <div className="w-full">
                      <PipelineCell
                        kind={1}
                        phase={phase}
                        enabled={telActive || activeStage < 0}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="absolute inset-y-0 right-0 z-10 grid w-[32%] grid-rows-3">
              {PIPE_SINKS.map((sink, index) => (
                <div key={sink.labelKey} className="flex items-center">
                  <TelemetryNode
                    label={t(sink.labelKey)}
                    icon={sink.icon}
                    active={telActive}
                    complete={rowPhases[index] === 2}
                  />
                </div>
              ))}
            </div>
          </div>

          <div
            className={`border-border/60 mt-auto flex h-10 items-center justify-between border-t pt-2 ${FONT.body}`}
          >
            <span
              className={
                telActive
                  ? "text-teal-700 dark:text-teal-300"
                  : "text-foreground"
              }
            >
              {t("agent-runtime-demo.systemState")}
            </span>
            <span className="text-muted-foreground">
              {t("agent-runtime-demo.collectMonitor")}
            </span>
          </div>
        </div>
      </div>
    </figure>
  )
}
