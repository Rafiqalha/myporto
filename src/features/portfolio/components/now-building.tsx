import { addQueryParams } from "@/utils/url"
import { ArrowUpRightIcon } from "lucide-react"

import { UTM_PARAMS } from "@/config/site"
import { cn } from "@/lib/utils"
import {
  Panel,
  PanelHeader,
  PanelTitle,
  PanelTitleSup,
} from "@/features/portfolio/components/panel"
import { PanelTitleCopy } from "@/features/portfolio/components/panel-title-copy"
import type { NowStep, NowStepState } from "@/features/portfolio/data/now"
import { NOW } from "@/features/portfolio/data/now"

import { StatusIndicator } from "./status-indicator"

const ID = "now"

const STATE_LABELS: Record<NowStepState, string> = {
  done: "Done",
  active: "In progress",
  next: "Next",
}

export function NowBuilding() {
  const doneCount = NOW.steps.filter((step) => step.state === "done").length

  return (
    <Panel id={ID}>
      <PanelHeader>
        <PanelTitle>
          <a href={`#${ID}`}>Now</a>
          <PanelTitleSup>building</PanelTitleSup>
          <PanelTitleCopy id={ID} />
        </PanelTitle>
      </PanelHeader>

      <div className="grid sm:grid-cols-[1fr_auto]">
        <div className="space-y-3 p-4">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h3 className="text-2xl/none font-medium tracking-tight">
              {NOW.title}
            </h3>
            <StatusIndicator status="building" />
          </div>

          <p className="text-balance text-muted-foreground">{NOW.tagline}</p>

          <p className="text-sm/6 text-pretty">{NOW.summary}</p>
        </div>

        <dl className="grid grid-cols-3 border-t border-line font-mono text-sm sm:w-48 sm:grid-cols-1 sm:border-t-0 sm:border-l">
          <Meta label="Role">{NOW.role}</Meta>
          <Meta label="Since">{NOW.since}</Meta>
          <Meta label="Domain">
            <a
              className="link-underline inline-flex items-center gap-0.5"
              href={addQueryParams(NOW.link, UTM_PARAMS)}
              target="_blank"
              rel="noopener"
            >
              {NOW.linkLabel}
              <ArrowUpRightIcon className="size-3.5" aria-hidden />
            </a>
          </Meta>
        </dl>
      </div>

      <div className="screen-line-top">
        <div className="flex items-center justify-between px-4 pt-3 pb-2 font-mono text-xs text-muted-foreground">
          <span className="tracking-wider uppercase">Pipeline</span>
          <span className="tabular-nums">
            {doneCount}/{NOW.steps.length} complete
          </span>
        </div>

        <ol className="grid sm:grid-cols-4">
          {NOW.steps.map((step, index) => (
            <PipelineStep key={step.title} step={step} index={index} />
          ))}
        </ol>
      </div>
    </Panel>
  )
}

function Meta({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="flex min-w-0 flex-col gap-1 border-line px-4 py-3 not-last:border-r sm:not-last:border-r-0 sm:not-last:border-b">
      <dt className="text-[0.625rem]/4 font-medium tracking-wider text-muted-foreground uppercase">
        {label}
      </dt>
      <dd className="truncate">{children}</dd>
    </div>
  )
}

function PipelineStep({ step, index }: { step: NowStep; index: number }) {
  return (
    <li
      className={cn(
        "relative flex gap-3 border-t border-line p-4 sm:flex-col sm:gap-2",
        "sm:not-first:border-l",
        step.state === "next" && "text-muted-foreground"
      )}
    >
      <div className="flex items-center gap-2 pt-0.5 sm:pt-0">
        <StepMarker state={step.state} />
        <span className="font-mono text-xs text-muted-foreground tabular-nums">
          {(index + 1).toString().padStart(2, "0")}
        </span>
      </div>

      <div className="min-w-0 space-y-1">
        <p className="text-sm/5 font-medium">
          {step.title}
          <span className="sr-only">: {STATE_LABELS[step.state]}</span>
        </p>
        <p className="text-sm/5 text-pretty text-muted-foreground">
          {step.detail}
        </p>
      </div>
    </li>
  )
}

function StepMarker({ state }: { state: NowStepState }) {
  if (state === "done") {
    return (
      <span
        className="flex size-4 items-center justify-center rounded-full bg-foreground text-background"
        aria-hidden
      >
        <svg viewBox="0 0 12 12" className="size-2.5" fill="none">
          <path
            d="M2.5 6.25 5 8.5l4.5-5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    )
  }

  if (state === "active") {
    return (
      <span
        className="relative flex size-4 items-center justify-center"
        aria-hidden
      >
        <span className="absolute inline-flex size-3 animate-ping rounded-full bg-amber-500 opacity-40 motion-reduce:animate-none" />
        <span className="relative inline-flex size-2 rounded-full bg-amber-500" />
      </span>
    )
  }

  return (
    <span
      className="flex size-4 items-center justify-center rounded-full border border-dashed border-muted-foreground/60"
      aria-hidden
    />
  )
}
