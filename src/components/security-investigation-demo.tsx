import { motion, useReducedMotion } from "framer-motion"
import type { IconType } from "react-icons"
import {
  LuArrowDown,
  LuArrowRight,
  LuDatabase,
  LuGrid2X2,
  LuMonitor,
  LuNetwork,
  LuPlug,
  LuShield,
  LuSquareTerminal,
} from "react-icons/lu"
import { useTranslation } from "react-i18next"
import { useStepCycle } from "@/hooks/use-step-cycle"

const CARD_CLASS =
  "bg-card relative flex h-[326px] w-full max-w-[340px] flex-col overflow-hidden rounded-lg border p-3.5 shadow-sm transition-[border-color,box-shadow] duration-500 lg:max-w-none lg:flex-1"

const FONT = {
  root: "text-[10px]",
  header: "text-[10px] sm:text-[10px]",
  body: "text-[10px]",
  caption: "text-[10px]",
  nodeValue: "text-[10px]",
  nodeValueCentral: "text-[10px]",
} as const

const FLOW_TRANSITION = {
  duration: 1.25,
  ease: "linear" as const,
  repeat: Infinity,
}

interface PanelHeaderProps {
  title: string
  meta: string
  active: boolean
  checked: boolean
  tone: "amber" | "teal"
}

interface AnimatedRouteProps {
  d: string
  active: boolean
  tone: "amber" | "teal"
}

interface SourceNodeProps {
  label: string
  icon: IconType
  active: boolean
  delay: number
}

interface JobModuleProps {
  label: string
  icon: IconType
  job: string
  className: string
  active: boolean
  delay: number
}

interface GraphNodeProps {
  label: string
  value: string
  className: string
  active: boolean
  delay: number
  central?: boolean
}

const SOURCE_NODES: Array<Pick<SourceNodeProps, "label" | "icon">> = [
  { label: "SIEM", icon: LuGrid2X2 },
  { label: "EDR", icon: LuMonitor },
  { label: "NDR", icon: LuNetwork },
  { label: "TI / SANDBOX", icon: LuShield },
]

const JOB_MODULES: Array<
  Pick<JobModuleProps, "icon" | "job" | "className"> & { labelKey: string }
> = [
  {
    labelKey: "security-investigation-demo.jobModules.sqlQuery",
    icon: LuDatabase,
    job: "JOB-01",
    className: "top-1 left-[31%] w-[38%]",
  },
  {
    labelKey: "security-investigation-demo.jobModules.pythonCmd",
    icon: LuSquareTerminal,
    job: "JOB-02",
    className: "bottom-4 left-[7%] w-[41%]",
  },
  {
    labelKey: "security-investigation-demo.jobModules.skillMcpCall",
    icon: LuPlug,
    job: "JOB-03",
    className: "right-[7%] bottom-4 w-[41%]",
  },
]

const GRAPH_NODES: Array<
  Pick<GraphNodeProps, "value" | "className"> & { labelKey: string }
> = [
  {
    labelKey: "security-investigation-demo.eventB",
    value: "login: unknown",
    className: "top-0 left-0 w-[34%]",
  },
  {
    labelKey: "security-investigation-demo.eventA",
    value: "process: powershell",
    className: "top-0 right-0 w-[38%]",
  },
  {
    labelKey: "security-investigation-demo.ip",
    value: "185.x.x.x",
    className: "top-[40%] right-0 w-[29%]",
  },
  {
    labelKey: "security-investigation-demo.hash",
    value: "a94f...",
    className: "right-[2%] bottom-0 w-[36%]",
  },
  {
    labelKey: "security-investigation-demo.incident1",
    value: "SIEM alert",
    className: "bottom-0 left-0 w-[34%]",
  },
]

function PanelHeader({ title, meta, active, checked, tone }: PanelHeaderProps) {
  const activeText =
    tone === "amber"
      ? "text-amber-600 dark:text-amber-400"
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
        className={`flex shrink-0 items-center gap-1 whitespace-nowrap transition-colors duration-300 ${
          active ? activeText : ""
        }`}
      >
        <span
          className={`size-1 rounded-full transition-colors duration-300 ${
            active ? `${activeDot} motion-safe:animate-pulse` : "bg-border"
          }`}
        />
        {meta}
      </span>
    </div>
  )
}

function AnimatedRoute({ d, active, tone }: AnimatedRouteProps) {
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
      strokeDasharray="3 4"
      vectorEffect="non-scaling-stroke"
      className={`transition-colors duration-500 ${
        active ? activeColor : "text-muted-foreground/30"
      }`}
      initial={false}
      animate={
        active ? { strokeDashoffset: [0, -14] } : { strokeDashoffset: 0 }
      }
      transition={active ? FLOW_TRANSITION : { duration: 0.2 }}
    />
  )
}

function SourceNode({ label, icon: Icon, active, delay }: SourceNodeProps) {
  return (
    <div
      className={`bg-card relative z-10 flex h-12 min-w-0 items-center gap-1.5 rounded-md border px-2 transition-[border-color,color] duration-300 ${
        active
          ? "border-amber-500/45 bg-amber-500/[0.04] text-amber-700 dark:border-amber-400/40 dark:text-amber-300"
          : "border-border/80 text-foreground"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <span
        className={`flex size-5 shrink-0 items-center justify-center rounded border transition-colors duration-300 ${
          active
            ? "border-amber-500/35 bg-amber-500/10"
            : "border-border/70 bg-muted/40"
        }`}
      >
        <Icon className="size-3" aria-hidden="true" />
      </span>
      <span className={`truncate font-semibold tracking-tight ${FONT.body}`}>
        {label}
      </span>
      <span
        className={`ml-auto size-1 shrink-0 rounded-full ${
          active
            ? "bg-amber-500 motion-safe:animate-pulse dark:bg-amber-400"
            : "bg-border"
        }`}
        style={{ animationDelay: `${delay}ms` }}
      />
    </div>
  )
}

function JobModule({
  label,
  icon: Icon,
  job,
  className,
  active,
  delay,
}: JobModuleProps) {
  return (
    <motion.div
      className={`bg-card absolute z-10 flex h-[58px] min-w-0 flex-col rounded-md border px-2 py-1.5 transition-[border-color] duration-300 ${className} ${
        active
          ? "border-teal-500/45 bg-teal-500/[0.04] dark:border-teal-400/40"
          : "border-border/80"
      }`}
      initial={false}
      animate={active ? { y: [0, -1, 0] } : { y: 0 }}
      transition={
        active
          ? { duration: 0.55, delay: delay / 1000, ease: "easeOut" }
          : { duration: 0.2 }
      }
    >
      <div
        className={`text-muted-foreground flex items-center justify-between gap-1 leading-none ${FONT.caption}`}
      >
        <span className="truncate">{job}</span>
        <span
          className={`size-1 rounded-full ${
            active
              ? "bg-teal-600 motion-safe:animate-pulse dark:bg-teal-400"
              : "bg-border"
          }`}
          style={{ animationDelay: `${delay}ms` }}
        />
      </div>
      <div className="mt-1 flex min-w-0 flex-1 items-center gap-1.5">
        <span
          className={`flex size-5 shrink-0 items-center justify-center rounded border ${
            active
              ? "border-teal-500/35 bg-teal-500/10 text-teal-700 dark:text-teal-300"
              : "border-border/70 bg-muted/40 text-foreground"
          }`}
        >
          <Icon className="size-3" aria-hidden="true" />
        </span>
        <span
          className={`text-foreground min-w-0 leading-tight font-semibold ${FONT.caption}`}
        >
          {label}
        </span>
      </div>
    </motion.div>
  )
}

function GraphNode({
  label,
  value,
  className,
  active,
  delay,
  central = false,
}: GraphNodeProps) {
  return (
    <div className={`absolute z-10 ${className}`}>
      <motion.div
        className={`bg-card flex w-full min-w-0 flex-col justify-center rounded-md border px-2 transition-[border-color,color] duration-300 ${
          central ? "h-12" : "h-9"
        } ${
          active
            ? "bg-card border-teal-500/50 dark:border-teal-400/45"
            : central
              ? "border-teal-500/30"
              : "border-border/80"
        }`}
        initial={false}
        animate={
          active
            ? { opacity: [0.72, 1], scale: [0.97, 1] }
            : { opacity: 1, scale: 1 }
        }
        transition={{ duration: 0.4, delay: delay / 1000, ease: "easeOut" }}
      >
        <span
          className={`truncate leading-none font-medium ${FONT.caption} ${
            active || central
              ? "text-teal-700 dark:text-teal-300"
              : "text-muted-foreground"
          }`}
        >
          {label}
        </span>
        <span
          className={`mt-1 truncate leading-none font-semibold ${
            central ? FONT.nodeValueCentral : FONT.nodeValue
          }`}
        >
          {value}
        </span>
      </motion.div>
    </div>
  )
}

function FlowConnector({
  active,
  tone,
}: Pick<PanelHeaderProps, "active" | "tone">) {
  const activeColor =
    tone === "amber"
      ? "border-amber-500/45 bg-amber-500/[0.06] text-amber-700 dark:border-amber-400/40 dark:text-amber-300"
      : "border-teal-500/45 bg-teal-500/[0.06] text-teal-700 dark:border-teal-400/40 dark:text-teal-300"

  return (
    <div className="flex h-8 w-full shrink-0 items-center justify-center lg:h-auto lg:w-8 xl:w-10">
      <motion.span
        className={`bg-card flex size-5 items-center justify-center rounded-md border shadow-sm transition-[border-color,color] duration-500 ${
          active ? activeColor : "border-border/80 text-muted-foreground/55"
        }`}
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

interface Props {
  onLoop?: () => void
}

export function SecurityInvestigationDemo({ onLoop }: Props) {
  const { t } = useTranslation()
  const reduceMotion = useReducedMotion()
  const activeStep = useStepCycle(3, 4200, onLoop)

  const activeStage = reduceMotion ? -1 : activeStep
  const sourceActive = activeStage === 0
  const jobsActive = activeStage === 1
  const graphActive = activeStage === 2
  const checkedStageCount = activeStage < 0 ? 3 : activeStage + 1

  const jobStatus =
    activeStage === 0
      ? t("security-investigation-demo.statusWaiting")
      : activeStage === 2
        ? t("security-investigation-demo.statusCompleted")
        : t("security-investigation-demo.statusRunning")

  const progress =
    activeStage === 0 ? "14%" : activeStage === 2 ? "100%" : "38%"

  return (
    <figure
      className={`w-full py-2 font-mono select-none sm:py-6 ${FONT.root}`}
      role="img"
      aria-label={t("security-investigation-demo.ariaLabel")}
    >
      <div
        className="flex w-full flex-col items-center justify-center lg:flex-row lg:items-stretch"
        aria-hidden="true"
      >
        <div
          className={`${CARD_CLASS} ${
            sourceActive
              ? "border-amber-500/50 bg-amber-500/[0.015] ring-1 ring-amber-500/15 dark:border-amber-400/45"
              : "border-border"
          }`}
        >
          <PanelHeader
            title={t("security-investigation-demo.sourcesTitle")}
            meta={t("security-investigation-demo.sourcesMeta")}
            active={sourceActive}
            checked={checkedStageCount > 0}
            tone="amber"
          />

          <div className="relative mt-3 h-44 shrink-0">
            <svg
              className="absolute inset-0 h-full w-full"
              viewBox="0 0 260 176"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <AnimatedRoute
                d="M53 82V96H110 M165 82V96H110 M53 126V112H110 M165 126V112H110 M110 96V110 M110 103H260"
                active={sourceActive}
                tone="amber"
              />
              <motion.circle
                cx="110"
                cy="103"
                fill="currentColor"
                className={
                  sourceActive
                    ? "text-amber-500 dark:text-amber-400"
                    : "text-muted-foreground/40"
                }
                initial={false}
                animate={
                  sourceActive
                    ? { r: [2.5, 4, 2.5], opacity: [0.55, 1, 0.55] }
                    : { r: 2.5, opacity: 0.7 }
                }
                transition={
                  sourceActive
                    ? { duration: 1.4, repeat: Infinity, ease: "easeInOut" }
                    : { duration: 0.2 }
                }
              />
            </svg>

            <div className="absolute top-8 left-4 grid w-[84%] grid-cols-2 gap-x-2 gap-y-11">
              {SOURCE_NODES.map((source, index) => (
                <SourceNode
                  key={source.label}
                  {...source}
                  active={sourceActive}
                  delay={index * 110}
                />
              ))}
            </div>

            <span
              className={`bg-card absolute top-1/2 right-0 z-10 -translate-y-1/2 rounded border px-1 py-0.5 leading-none ${FONT.caption} ${
                sourceActive
                  ? "border-amber-500/40 text-amber-700 dark:text-amber-300"
                  : "border-border/70 text-muted-foreground"
              }`}
            >
              4:1
            </span>
          </div>

          <div
            className={`border-border/60 mt-auto flex h-10 items-center justify-between border-t pt-2 ${FONT.body}`}
          >
            <span className="text-muted-foreground">
              {t("security-investigation-demo.dataNormalization")}
            </span>
            <span
              className={
                sourceActive
                  ? "text-amber-700 dark:text-amber-300"
                  : "text-foreground"
              }
            >
              {t("security-investigation-demo.streamMerge")}
            </span>
          </div>
        </div>

        <FlowConnector active={sourceActive} tone="amber" />

        <div
          className={`${CARD_CLASS} ${
            jobsActive
              ? "border-teal-500/50 bg-teal-500/[0.015] ring-1 ring-teal-500/15 dark:border-teal-400/45"
              : "border-border"
          }`}
        >
          <PanelHeader
            title={t("security-investigation-demo.runtimeTitle")}
            meta={t("security-investigation-demo.runtimeMeta")}
            active={jobsActive}
            checked={checkedStageCount > 1}
            tone="teal"
          />

          <div className="relative mt-2 h-[164px] shrink-0">
            <svg
              className="absolute inset-0 z-0 h-full w-full"
              viewBox="0 0 260 164"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <AnimatedRoute
                d="M0 82H190 M60 82V34H81 M71 82V90 M190 82V90 M180 34H250V156 M71 148V156H250 M190 148V156 M250 82H260"
                active={jobsActive}
                tone="teal"
              />
              <motion.circle
                cx="4"
                cy="82"
                fill="currentColor"
                className={
                  jobsActive
                    ? "text-teal-600 dark:text-teal-400"
                    : "text-muted-foreground/40"
                }
                initial={false}
                animate={
                  jobsActive
                    ? { r: [2.5, 4, 2.5], opacity: [0.55, 1, 0.55] }
                    : { r: 2.5, opacity: 0.7 }
                }
                transition={
                  jobsActive
                    ? { duration: 1.4, repeat: Infinity, ease: "easeInOut" }
                    : { duration: 0.2 }
                }
              />
              <motion.circle
                cx="256"
                cy="82"
                fill="currentColor"
                className={
                  jobsActive
                    ? "text-teal-600 dark:text-teal-400"
                    : "text-muted-foreground/40"
                }
                initial={false}
                animate={
                  jobsActive
                    ? { r: [2.5, 4, 2.5], opacity: [0.55, 1, 0.55] }
                    : { r: 2.5, opacity: 0.7 }
                }
                transition={
                  jobsActive
                    ? {
                        duration: 1.4,
                        delay: 0.3,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }
                    : { duration: 0.2 }
                }
              />
            </svg>

            {JOB_MODULES.map((job, index) => (
              <JobModule
                key={job.job}
                {...job}
                label={t(job.labelKey)}
                active={jobsActive}
                delay={index * 130}
              />
            ))}
          </div>

          <div className="border-border/60 mt-auto border-t pt-2">
            <div
              className={`flex items-center justify-between gap-2 ${FONT.body}`}
            >
              <span
                className={
                  jobsActive
                    ? "text-teal-700 dark:text-teal-300"
                    : "text-foreground"
                }
              >
                {jobStatus}
              </span>
              <span className="text-muted-foreground tabular-nums">
                {progress}
              </span>
            </div>
            <div className="bg-muted mt-1.5 h-1 overflow-hidden rounded-full">
              <div
                className={`h-full rounded-full transition-[width,background-color] duration-700 ${
                  jobsActive
                    ? "bg-teal-600 dark:bg-teal-400"
                    : "bg-muted-foreground/45"
                }`}
                style={{ width: progress }}
              />
            </div>
            <div
              className={`text-muted-foreground mt-2 grid grid-cols-3 gap-1 text-center ${FONT.caption}`}
            >
              <span>{t("security-investigation-demo.readOnly")}</span>
              <span>{t("security-investigation-demo.toolLaunch")}</span>
              <span>{t("security-investigation-demo.contextEnrichment")}</span>
            </div>
          </div>
        </div>

        <FlowConnector active={jobsActive} tone="teal" />

        <div
          className={`${CARD_CLASS} ${
            graphActive
              ? "border-teal-500/50 bg-teal-500/[0.015] ring-1 ring-teal-500/15 dark:border-teal-400/45"
              : "border-border"
          }`}
        >
          <PanelHeader
            title={t("security-investigation-demo.mapTitle")}
            meta={t("security-investigation-demo.mapMeta")}
            active={graphActive}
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
              <AnimatedRoute d="M0 95H81" active={graphActive} tone="teal" />
              <motion.circle
                cx="4"
                cy="95"
                fill="currentColor"
                className={
                  graphActive
                    ? "text-teal-600 dark:text-teal-400"
                    : "text-muted-foreground/40"
                }
                initial={false}
                animate={
                  graphActive
                    ? { r: [2.5, 4, 2.5], opacity: [0.55, 1, 0.55] }
                    : { r: 2.5, opacity: 0.7 }
                }
                transition={
                  graphActive
                    ? { duration: 1.4, repeat: Infinity, ease: "easeInOut" }
                    : { duration: 0.2 }
                }
              />
              <motion.path
                d="M130 95L44 18 M130 95L211 18 M130 95H223 M130 95L213 173 M130 95L44 173"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                className={`transition-colors duration-500 ${
                  graphActive
                    ? "text-teal-600/65 dark:text-teal-400/60"
                    : "text-muted-foreground/30"
                }`}
                initial={false}
                animate={
                  graphActive
                    ? { pathLength: [0, 1], opacity: [0.35, 1] }
                    : { pathLength: 1, opacity: 0.7 }
                }
                transition={
                  graphActive
                    ? { duration: 1.1, ease: "easeOut" }
                    : { duration: 0.25 }
                }
              />
            </svg>

            {GRAPH_NODES.map((node, index) => (
              <GraphNode
                key={node.labelKey}
                {...node}
                label={t(node.labelKey)}
                active={graphActive}
                delay={180 + index * 90}
              />
            ))}

            <GraphNode
              label={t("security-investigation-demo.event0")}
              value="HOST: WS-17"
              className="top-1/2 left-1/2 w-[38%] -translate-x-1/2 -translate-y-1/2"
              active={graphActive}
              delay={80}
              central
            />
          </div>

          <div
            className={`border-border/60 mt-auto grid h-10 grid-cols-3 border-t pt-2 text-center ${FONT.caption}`}
          >
            <div>
              <span className="text-muted-foreground block">
                {t("security-investigation-demo.events")}
              </span>
              <span className="text-foreground mt-0.5 block font-semibold">
                27
              </span>
            </div>
            <div className="border-border/60 border-x">
              <span className="text-muted-foreground block">
                {t("security-investigation-demo.entities")}
              </span>
              <span
                className={`mt-0.5 block font-semibold ${
                  graphActive
                    ? "text-teal-700 dark:text-teal-300"
                    : "text-foreground"
                }`}
              >
                6
              </span>
            </div>
            <div>
              <span className="text-muted-foreground block">
                {t("security-investigation-demo.artifacts")}
              </span>
              <span className="text-foreground mt-0.5 block font-semibold">
                4
              </span>
            </div>
          </div>
        </div>
      </div>
    </figure>
  )
}
