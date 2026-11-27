import { cn } from "@/lib/utils"

import type { ProjectStatus } from "../types/projects"

const STATUS: Record<ProjectStatus, { label: string; dot: string }> = {
  live: { label: "Ready", dot: "bg-success" },
  building: { label: "Building", dot: "bg-amber-500" },
  prototype: { label: "Prototype", dot: "bg-info" },
  archived: { label: "Archived", dot: "bg-muted-foreground/60" },
}

/** Deploy-log style status: a colored dot and a label, like a build row. */
export function StatusIndicator({
  status,
  className,
}: {
  status: ProjectStatus
  className?: string
}) {
  const { label, dot } = STATUS[status]
  const isPulsing = status === "building"

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground",
        className
      )}
    >
      <span className="relative flex size-2 items-center justify-center">
        {isPulsing && (
          <span
            className={cn(
              "absolute inline-flex size-2.5 animate-ping rounded-full opacity-40 motion-reduce:animate-none",
              dot
            )}
            aria-hidden
          />
        )}
        <span
          className={cn("relative inline-flex size-2 rounded-full", dot)}
          aria-hidden
        />
      </span>
      {label}
    </span>
  )
}
