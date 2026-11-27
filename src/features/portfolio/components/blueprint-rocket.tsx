"use client"

import { useId, useRef } from "react"
import type { MotionValue, Transition } from "motion/react"
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react"

/**
 * A technical drawing of a launch vehicle that doubles as the page map.
 *
 * - On load, the outlines draw themselves in, like a pen plotter.
 * - On scroll, the stages separate along the centerline (an exploded view).
 * - Each stage carries a callout that links to a chapter of the page.
 *
 * Drawn on a 640×300 sheet. Strokes use `vector-effect: non-scaling-stroke`
 * so they stay 1px at any size, matching the hairlines of the layout.
 */

type Stage = {
  id: string
  /** Position along the axis in the exploded view; the tank stays put. */
  order: number
  /** Stage outline(s), drawn in with `pathLength`. */
  paths: string[]
  /** Dashed internal details. */
  details?: string[]
  /** Diagonal hatch fill, drawn over the stage's background. */
  hatch?: string
  callout?: Callout
}

type Callout = {
  index: string
  part: string
  chapter: string
  href: string
  /** Leader line from the part to the label; starts with `M x y`. */
  leader: string
  label: { x: number; y: number }
  placement: "top" | "bottom"
}

const AXIS_Y = 140

const STAGES: Stage[] = [
  {
    id: "nozzle",
    order: -2,
    paths: ["M130 120V160L84 178V102Z"],
    details: ["M107 111V169"],
  },
  {
    id: "engine",
    order: -1,
    paths: [
      "M130 112H180V168H130Z",
      "M134 112H176L146 74H134Z",
      "M134 168H176L146 206H134Z",
    ],
    details: ["M155 112V168"],
    callout: {
      index: "01",
      part: "Engine",
      chapter: "Origin story",
      href: "#hello",
      leader: "M146 92V46",
      label: { x: 146, y: 22 },
      placement: "top",
    },
  },
  {
    id: "tank",
    order: 0,
    paths: ["M180 108H330V172H180Z"],
    details: ["M198 108Q186 140 198 172", "M312 108Q324 140 312 172"],
    hatch: "M200 110H310V170H200Z",
    callout: {
      index: "02",
      part: "Fuel tank",
      chapter: "Stack",
      href: "#stack",
      leader: "M255 172V236",
      label: { x: 255, y: 250 },
      placement: "bottom",
    },
  },
  {
    id: "avionics",
    order: 1,
    paths: ["M330 108H352V172H330Z"],
    details: ["M336 118V130", "M341 118V130", "M346 118V130"],
    callout: {
      index: "03",
      part: "Avionics",
      chapter: "Experience",
      href: "#experience",
      leader: "M341 108V46",
      label: { x: 341, y: 22 },
      placement: "top",
    },
  },
  {
    id: "payload",
    order: 2,
    paths: ["M352 108H440V172H352Z"],
    details: [
      "M362 118H430V162H362Z",
      "M386 140a10 10 0 1 0 20 0a10 10 0 1 0 -20 0",
      "M370 136H384V144H370Z",
      "M408 136H422V144H408Z",
    ],
    callout: {
      index: "04",
      part: "Payload",
      chapter: "Projects",
      href: "#projects",
      leader: "M396 172V236",
      label: { x: 396, y: 250 },
      placement: "bottom",
    },
  },
  {
    id: "nose",
    order: 3,
    paths: ["M440 108C480 108 520 125 548 140C520 155 480 172 440 172Z"],
    details: ["M462 112V168"],
    callout: {
      index: "05",
      part: "Nose cone",
      chapter: "Now building",
      href: "#now",
      leader: "M500 120L548 46",
      label: { x: 548, y: 22 },
      placement: "top",
    },
  },
]

/** Pixels each stage travels per unit of `order` when fully exploded. */
const EXPLODE_SPREAD = 10

const drawTransition = (delay: number): Transition => ({
  pathLength: { delay, duration: 1.1, ease: [0.65, 0, 0.35, 1] },
  opacity: { delay, duration: 0.01 },
})

export function BlueprintRocket() {
  const id = useId()
  const hatchId = `rocket-hatch-${id}`

  const ref = useRef<HTMLDivElement>(null)
  const shouldReduceMotion = useReducedMotion()
  const animate = !shouldReduceMotion

  // 0 while the drawing sits at the top of the viewport, 1 once it has
  // scrolled out: the stages pull apart as the visitor reads on.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })
  const explode = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.4,
  })

  return (
    <div ref={ref} className="relative">
      <svg
        className="block h-auto w-full overflow-visible text-foreground select-none"
        viewBox="0 0 640 300"
        fill="none"
        role="img"
        aria-labelledby={`${id}-title`}
      >
        <title id={`${id}-title`}>
          Technical drawing of a rocket. Each stage links to a section of this
          page: engine to the origin story, fuel tank to the stack, avionics to
          experience, payload to projects, and the nose cone to what I am
          building now.
        </title>

        <defs>
          <pattern
            id={hatchId}
            width="6"
            height="6"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <path className="stroke-line" d="M0 0V6" strokeWidth="1" />
          </pattern>
        </defs>

        <Centerline />

        {STAGES.map((stage, index) => (
          <StageGroup
            key={stage.id}
            stage={stage}
            explode={explode}
            drawDelay={animate ? 0.12 * index : 0}
            animate={animate}
            hatchFill={`url(#${hatchId})`}
          />
        ))}

        <OverallDimension />
        <TitleBlock />
      </svg>
    </div>
  )
}

function StageGroup({
  stage,
  explode,
  drawDelay,
  animate,
  hatchFill,
}: {
  stage: Stage
  explode: MotionValue<number>
  drawDelay: number
  animate: boolean
  hatchFill: string
}) {
  const x = useTransform(explode, (v) =>
    animate ? v * stage.order * EXPLODE_SPREAD : 0
  )

  return (
    <motion.g style={{ x }}>
      {stage.paths.map((d) => (
        <motion.path
          key={d}
          d={d}
          className="fill-background stroke-foreground"
          strokeWidth={1}
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          initial={animate ? { pathLength: 0, opacity: 0 } : false}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={drawTransition(drawDelay)}
        />
      ))}

      {stage.hatch && (
        <motion.path
          d={stage.hatch}
          fill={hatchFill}
          initial={animate ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
          transition={{ delay: drawDelay + 0.8, duration: 0.4 }}
        />
      )}

      {stage.details?.map((d) => (
        <motion.path
          key={d}
          d={d}
          className="stroke-muted-foreground/70"
          strokeWidth={1}
          strokeDasharray="3 3"
          vectorEffect="non-scaling-stroke"
          initial={animate ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
          transition={{ delay: drawDelay + 0.8, duration: 0.4 }}
        />
      ))}

      {stage.callout && (
        <StageCallout
          callout={stage.callout}
          delay={drawDelay + 0.9}
          animate={animate}
        />
      )}
    </motion.g>
  )
}

function StageCallout({
  callout,
  delay,
  animate,
}: {
  callout: Callout
  delay: number
  animate: boolean
}) {
  const isTop = callout.placement === "top"
  const { x, y } = callout.label
  const start = leaderStart(callout.leader)

  return (
    <motion.a
      href={callout.href}
      // The route progress bar passes an SVG link's raw href to `new URL()`
      // without a base, which throws on a bare "#hash". A jump within the
      // page is not a route change anyway, so opt these links out.
      data-disable-progress="true"
      className="group/callout outline-none"
      aria-label={`${callout.part}: ${callout.chapter}`}
      initial={animate ? { opacity: 0 } : false}
      animate={{ opacity: 1 }}
      transition={{ delay, duration: 0.4 }}
    >
      <path
        d={callout.leader}
        className="stroke-dimension transition-colors group-hover/callout:stroke-foreground group-focus-visible/callout:stroke-foreground"
        strokeWidth={1}
        vectorEffect="non-scaling-stroke"
      />
      <circle cx={start.x} cy={start.y} r={2} className="fill-foreground" />

      {/* Generous invisible hit area so the label is easy to click. */}
      <rect
        x={x - 52}
        y={isTop ? y - 14 : y - 12}
        width={104}
        height={32}
        fill="transparent"
      />

      <g className="max-sm:hidden">
        <text
          x={x}
          y={y}
          textAnchor="middle"
          className="fill-muted-foreground font-mono text-[10px] tracking-wider uppercase transition-colors group-hover/callout:fill-foreground group-focus-visible/callout:fill-foreground"
        >
          {callout.index} · {callout.part}
        </text>
        <text
          x={x}
          y={y + 14}
          textAnchor="middle"
          className="fill-foreground text-[11px] font-medium underline-offset-2 group-hover/callout:underline group-focus-visible/callout:underline"
        >
          {callout.chapter} ↗
        </text>
      </g>
    </motion.a>
  )
}

function Centerline() {
  return (
    <g aria-hidden>
      <path
        d={`M24 ${AXIS_Y}H616`}
        className="stroke-dimension"
        strokeWidth={1}
        strokeDasharray="14 4 2 4"
        vectorEffect="non-scaling-stroke"
      />
      <text
        x={20}
        y={AXIS_Y + 3}
        textAnchor="end"
        className="fill-dimension-foreground font-mono text-[9px]"
      >
        ℄
      </text>
    </g>
  )
}

/** Overall length callout, in the same idiom as the layout's frame width. */
function OverallDimension() {
  const y = 286
  const from = 84
  const to = 548

  return (
    <g className="text-dimension" aria-hidden>
      <path
        d={`M${from} 184V${y + 4}M${to} 146V${y + 4}`}
        stroke="currentColor"
        strokeWidth={1}
        vectorEffect="non-scaling-stroke"
      />
      <path
        d={`M${from} ${y}H${to}`}
        stroke="currentColor"
        strokeWidth={1}
        vectorEffect="non-scaling-stroke"
      />
      <path
        d={`M${from} ${y}l8 -3v6ZM${to} ${y}l-8 -3v6Z`}
        fill="currentColor"
      />
      <rect
        x={(from + to) / 2 - 18}
        y={y - 6}
        width={36}
        height={12}
        className="fill-background"
      />
      <text
        x={(from + to) / 2}
        y={y + 3.5}
        textAnchor="middle"
        className="fill-dimension-foreground font-mono text-[10px] tabular-nums"
      >
        {to - from}
      </text>
    </g>
  )
}

/** The engineering title block in the sheet's top-left corner. */
function TitleBlock() {
  const x = 8
  const y = 8
  const width = 80
  const rowHeight = 14
  const rows: [string, string][] = [
    ["DWG", "RAA-001"],
    ["PART", "R-01"],
    ["SCALE", "1:1"],
    ["REV", "2026.11"],
  ]

  return (
    <g className="max-sm:hidden" aria-hidden>
      <rect
        x={x}
        y={y}
        width={width}
        height={rows.length * rowHeight}
        className="fill-background stroke-line"
        strokeWidth={1}
        vectorEffect="non-scaling-stroke"
      />
      {rows.map(([label, value], index) => (
        <g key={label}>
          {index > 0 && (
            <path
              d={`M${x} ${y + index * rowHeight}H${x + width}`}
              className="stroke-line"
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
            />
          )}
          <text
            x={x + 5}
            y={y + index * rowHeight + 9.5}
            className="fill-dimension-foreground font-mono text-[7px] tracking-wider"
          >
            {label}
          </text>
          <text
            x={x + width - 5}
            y={y + index * rowHeight + 9.5}
            textAnchor="end"
            className="fill-muted-foreground font-mono text-[7px] tracking-wider"
          >
            {value}
          </text>
        </g>
      ))}
    </g>
  )
}

/** First coordinate pair of an absolute `M x y` path. */
function leaderStart(d: string) {
  const [x, y] = d
    .slice(1)
    .split(/[\sVHLC]/)
    .map(Number)
  return { x, y }
}
