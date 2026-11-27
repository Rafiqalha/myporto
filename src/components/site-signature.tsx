"use client"

import { useEffect, useEffectEvent, useRef, useState } from "react"
import type { AnimationPlaybackControls, MotionValue } from "motion/react"
import {
  animate,
  motion,
  motionValue,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react"

import { cn } from "@/lib/utils"

/**
 * Rafiq's handwritten signature, traced by hand into centerline strokes. Each
 * entry is one pen-down, listed in the order they are drawn.
 */
const STROKES = [
  "M38 85.2C37.2 90 37 95.2 38.8 98.2",
  "M48 83.2C45.4 89.6 41.2 97.2 39.2 105.2",
  "M94.8 52.2L40 131.6",
  "M128.4 3.8C108.8 37.6 82.8 83.6 70.6 134.4",
  "M51.8 104.6L88 105.2",
  "M126.2 28C114.8 49.6 90.8 95.6 80.8 119.6C76.8 129.6 75.2 139.6 76.4 144.8C77.2 147.6 80.4 145.6 83.2 141.6C87.8 135.2 92 128.8 95.4 123.6",
  "M138.8 30.6C126.8 53.6 106.8 91.6 101.2 115.6C98.8 126.6 99.4 132.8 102.8 134C108.4 135.6 121.8 119.6 129.8 105.6C136.8 93.6 142.4 80.6 144.8 72C146.8 67.2 142.4 65.2 136.8 65.6C128.4 66 121.2 71.2 120.4 78C119.6 84.8 126.4 88.8 137.2 90.8C150.8 93.6 170.8 97.6 182.4 100.2",
  "M187.4 1.2C170.8 33.6 138.8 103.6 130.6 150.8",
  "M168.4 36.4C161.8 45.6 152.8 56.6 145.2 68",
  "M166.8 77.6C172.8 75.6 179.2 73.2 184.8 72.4",
  "M179.8 78.2C181.8 76.8 184 75.6 186 75",
  "M183.2 80.2C186.4 78.6 189.6 77.4 192.4 76.8",
  "M201.2 103.2L157.4 149.6",
  "M198.4 105.6C196.4 117.6 194.8 127.6 194.6 137.6",
  "M173.8 131.6C182.8 131.6 190.4 133.2 196.8 136",
  "M196.4 106.8C186.8 127.6 173.8 153.6 164.8 180.6",
  "M120.4 56C122 49.6 116.8 42.4 106.8 39.2C90.8 35.2 62.8 43.2 38.8 59.6C14.8 76 0 97.6 1.2 117.6C2.4 131.6 10.8 139.6 19.8 138.6C58.8 127.6 118.8 113.6 178.8 105.2C208.8 102 234.8 99.6 245.8 97.2C249.2 96.4 247.2 94.8 242.8 94",
  "M10.8 143.2L26.8 142.4",
  "M188.2 151.8l0.2 0.4",
]

// In viewBox units per second. One speed for every stroke, so the long
// flourish takes longer than a tick mark, as it would on paper.
const PEN_SPEED = 700

const MIN_STROKE_DURATION = 0.06

// The nib's flight between strokes, timed by how far it travels.
const TRAVEL_SPEED = 2400

const MIN_TRAVEL_DURATION = 0.04

const MAX_TRAVEL_DURATION = 0.1

// How high the nib rises between strokes, as a share of a full lift.
const TRAVEL_LIFT = 0.4

const INK_FADE_DURATION = 0.3

const PEN_EASE = [0.25, 0.46, 0.45, 0.94] as const

const PEN_LAND_DURATION = 0.15

const PEN_LIFT_DURATION = 0.2

// Lets the nib leave the paper mid-flourish instead of stopping dead first.
const PEN_LIFT_OVERLAP = 0.06

// In viewBox units, along the pen axis.
const PEN_LIFT_DISTANCE = 16

const PEN_ANGLE = 45

const PEN_ANGLE_RADIANS = (PEN_ANGLE * Math.PI) / 180

// Sizes the pen to the signature, which is taller than the one it was drawn for.
const PEN_SCALE = 1.3

const IN_VIEW_MARGIN = "0px 0px -96px 0px"

type SignatureValues = {
  progress: MotionValue<number>
  inkOpacity: MotionValue<number>
  penLift: MotionValue<number>
}

type TimedStroke = {
  path: SVGPathElement
  length: number
  from: DOMPoint
  to: DOMPoint
  /** Where the stroke starts and ends on the 0-1 signing timeline. */
  start: number
  end: number
}

type Timeline = {
  strokes: TimedStroke[]
  /** Seconds from the first stroke to the last, flights included. */
  duration: number
}

/**
 * Signs itself the first time it scrolls fully into view, and again on click.
 * Adapted from the signature on chanhdai.com (MIT), extended from one stroke
 * to many: the pen lifts between strokes and flies to the next one.
 */
export function SiteSignature({
  className,
  ...props
}: React.ComponentProps<"button">) {
  const ref = useRef<HTMLButtonElement>(null)
  const pathRefs = useRef<(SVGPathElement | null)[]>([])
  const timelineRef = useRef<Timeline | null>(null)
  const controlsRef = useRef<AnimationPlaybackControls | null>(null)
  const isInView = useInView(ref, {
    once: true,
    amount: "all",
    margin: IN_VIEW_MARGIN,
  })
  const shouldReduceMotion = useReducedMotion()

  const progress = useMotionValue(0)
  const inkOpacity = useMotionValue(0)
  // 0 = nib on the paper, 1 = lifted away and hidden.
  const penLift = useMotionValue(1)
  const penX = useMotionValue(0)
  const penY = useMotionValue(0)
  const penOpacity = useTransform(penLift, [0, 1], [1, 0])

  const [strokeValues] = useState(() =>
    STROKES.map(() => ({ drawn: motionValue(0), opacity: motionValue(0) }))
  )

  useEffect(() => {
    function update() {
      const timeline = timelineRef.current
      if (!timeline) return

      const value = progress.get()
      timeline.strokes.forEach((stroke, index) => {
        strokeValues[index].drawn.set(getDrawnAmount(stroke, value))
        // An undrawn stroke would still paint its round cap as a dot.
        strokeValues[index].opacity.set(value > stroke.start ? 1 : 0)
      })

      const nib = getNibPoint(timeline, value)
      const distance = Math.max(penLift.get(), nib.lift) * PEN_LIFT_DISTANCE
      penX.set(nib.x + distance * Math.sin(PEN_ANGLE_RADIANS))
      penY.set(nib.y - distance * Math.cos(PEN_ANGLE_RADIANS))
    }

    const unsubscribers = [
      progress.on("change", update),
      penLift.on("change", update),
    ]
    return () => unsubscribers.forEach((unsubscribe) => unsubscribe())
  }, [progress, penLift, penX, penY, strokeValues])

  function sign() {
    const paths = pathRefs.current
    if (paths.length !== STROKES.length || !paths.every(Boolean)) return

    timelineRef.current ??= measureTimeline(paths as SVGPathElement[])

    controlsRef.current?.stop()
    const values = { progress, inkOpacity, penLift }
    controlsRef.current = shouldReduceMotion
      ? fadeInSignature(values)
      : drawSignature(values, timelineRef.current.duration)
  }

  const onFirstView = useEffectEvent(() => {
    // A click may have signed it already while the box was partly in view.
    if (!controlsRef.current) sign()
  })

  useEffect(() => {
    if (isInView) onFirstView()
  }, [isInView])

  useEffect(() => {
    return () => controlsRef.current?.stop()
  }, [])

  return (
    <button
      type="button"
      className={cn(
        "rounded-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        className
      )}
      {...props}
      ref={ref}
      onClick={sign}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="block h-auto w-full"
        fill="none"
        viewBox="0 0 249 182"
        // The pen reaches past the viewBox.
        overflow="visible"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.2"
        aria-hidden
      >
        <motion.g style={{ opacity: inkOpacity }}>
          {STROKES.map((d, index) => (
            <motion.path
              key={index}
              ref={(node) => {
                pathRefs.current[index] = node
              }}
              d={d}
              initial={{ pathSpacing: 2 }}
              style={{
                pathLength: strokeValues[index].drawn,
                opacity: strokeValues[index].opacity,
              }}
            />
          ))}
        </motion.g>

        <motion.g style={{ x: penX, y: penY, opacity: penOpacity }}>
          <TechnicalPen
            transform={`rotate(${PEN_ANGLE}) scale(${PEN_SCALE})`}
            strokeWidth={1.5}
          />
        </motion.g>
      </svg>

      <span className="sr-only">Sign again</span>
    </button>
  )
}

function drawSignature(
  { progress, inkOpacity, penLift }: SignatureValues,
  duration: number
) {
  inkOpacity.set(1)

  return animate([
    [penLift, 0, { duration: PEN_LAND_DURATION, ease: PEN_EASE }],
    // An explicit `from`, so a replay restarts from the first stroke rather
    // than from where the last run stopped.
    [progress, [0, 1], { duration, ease: "linear" }],
    [
      penLift,
      1,
      {
        duration: PEN_LIFT_DURATION,
        ease: PEN_EASE,
        at: `-${PEN_LIFT_OVERLAP}`,
      },
    ],
  ])
}

function fadeInSignature({ progress, inkOpacity }: SignatureValues) {
  progress.set(1)
  return animate(inkOpacity, [0, 1], { duration: INK_FADE_DURATION })
}

/** Lays the strokes out on one timeline, at a steady pen speed. */
function measureTimeline(paths: SVGPathElement[]): Timeline {
  let time = 0
  let previousEnd: DOMPoint | null = null

  const timed = paths.map((path) => {
    const length = path.getTotalLength()
    const from = path.getPointAtLength(0)
    const to = path.getPointAtLength(length)

    if (previousEnd) {
      const flight = Math.hypot(from.x - previousEnd.x, from.y - previousEnd.y)
      time += clamp(
        flight / TRAVEL_SPEED,
        MIN_TRAVEL_DURATION,
        MAX_TRAVEL_DURATION
      )
    }

    const start = time
    time += Math.max(length / PEN_SPEED, MIN_STROKE_DURATION)
    previousEnd = to

    return { path, length, from, to, start, end: time }
  })

  return {
    strokes: timed.map((stroke) => ({
      ...stroke,
      start: stroke.start / time,
      end: stroke.end / time,
    })),
    duration: time,
  }
}

function getDrawnAmount(stroke: TimedStroke, progress: number) {
  if (progress <= stroke.start) return 0
  if (progress >= stroke.end) return 1
  return easeStroke((progress - stroke.start) / (stroke.end - stroke.start))
}

/** Where the nib is, and how far it has risen while flying between strokes. */
function getNibPoint({ strokes }: Timeline, progress: number) {
  for (const [index, stroke] of strokes.entries()) {
    if (progress > stroke.end) continue

    if (progress >= stroke.start) {
      const point = stroke.path.getPointAtLength(
        getDrawnAmount(stroke, progress) * stroke.length
      )
      return { x: point.x, y: point.y, lift: 0 }
    }

    const previous = strokes[index - 1]
    if (!previous) return { x: stroke.from.x, y: stroke.from.y, lift: 0 }

    const flight = (progress - previous.end) / (stroke.start - previous.end)
    return {
      x: previous.to.x + (stroke.from.x - previous.to.x) * flight,
      y: previous.to.y + (stroke.from.y - previous.to.y) * flight,
      lift: Math.sin(Math.PI * flight) * TRAVEL_LIFT,
    }
  }

  const last = strokes[strokes.length - 1]
  return { x: last.to.x, y: last.to.y, lift: 0 }
}

// Half linear, half sine: the nib eases in and out of each stroke without
// stalling at the ends of the long ones.
function easeStroke(t: number) {
  return 0.5 * t + 0.25 * (1 - Math.cos(Math.PI * t))
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max)
}

/**
 * Drafting pen in the style of a Rotring Isograph, drawn upright with the
 * nib at the origin. Filled with the page background so the ink underneath
 * does not show through the outline.
 */
function TechnicalPen(props: React.ComponentProps<"g">) {
  return (
    <g className="fill-background" {...props}>
      <path d="M-5 -34V-74Q-5 -76 -3 -76H3Q5 -76 5 -74V-34Z" />
      {/* Real pens color-code this ring by nib width; here it takes the ink. */}
      <path className="fill-current" d="M-5.5 -30H5.5V-34H-5.5Z" />
      <path d="M-4.5 -14H4.5V-30H-4.5Z" />
      <path d="M-1.5 -6L-4.5 -14H4.5L1.5 -6Z" />
      <path d="M0 0V-6" />
    </g>
  )
}
