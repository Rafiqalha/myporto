import { addQueryParams } from "@/utils/url"
import { ArrowUpRightIcon, InfinityIcon } from "lucide-react"

import { UTM_PARAMS } from "@/config/site"
import {
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { Tag } from "@/components/ui/tag"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import {
  Collapsible,
  CollapsibleChevronsUpDownIcon,
} from "@/components/collapsible-animated"
import { Markdown } from "@/components/markdown"

import type { Project } from "../../types/projects"
import { StatusIndicator } from "../status-indicator"

/**
 * One row of the deploy log: build hash, project, status, and period. The
 * title expands the row (accordion pattern); the open link sits above the
 * row's click overlay so it stays independently clickable.
 */
export function ProjectItem({
  className,
  project,
}: {
  className?: string
  project: Project
}) {
  return (
    <Collapsible className={className} defaultOpen={project.isExpanded}>
      <div className="relative flex items-stretch hover:bg-accent-muted">
        <div className="flex w-22 shrink-0 flex-col justify-center gap-1 px-4 font-mono text-xs text-muted-foreground max-sm:hidden">
          <span className="tabular-nums" title="Build hash">
            {buildHash(project.id)}
          </span>
          <span className="text-[0.625rem] tracking-wider uppercase">
            {project.status === "live" ? "Production" : "Preview"}
          </span>
        </div>

        <div className="flex min-w-0 flex-1 items-center gap-3 border-dashed border-line p-4 sm:border-l">
          <div className="min-w-0 flex-1">
            <h3 className="mb-1 leading-snug font-medium text-balance">
              <CollapsibleTrigger className="text-left">
                <span className="absolute inset-0" aria-hidden />
                {project.title}
              </CollapsibleTrigger>
            </h3>

            <p className="truncate text-sm text-muted-foreground">
              {project.tagline}
            </p>
          </div>

          <dl className="flex shrink-0 flex-col items-end gap-1 text-sm text-muted-foreground">
            <dt className="sr-only">Status</dt>
            <dd>
              <StatusIndicator status={project.status} />
            </dd>

            {project.period && (
              <>
                <dt className="sr-only">Period</dt>
                <dd className="flex items-center gap-0.5 font-mono text-xs tabular-nums">
                  <PeriodValue period={project.period} />
                </dd>
              </>
            )}
          </dl>

          {project.link ? (
            <Tooltip>
              <TooltipTrigger
                render={
                  <a
                    className="relative flex size-6 shrink-0 items-center justify-center text-muted-foreground after:absolute after:-inset-2 hover:text-foreground"
                    href={addQueryParams(project.link, UTM_PARAMS)}
                    target="_blank"
                    rel="noopener"
                    aria-label={`Open ${project.title}`}
                  >
                    <ArrowUpRightIcon className="pointer-events-none size-4" />
                  </a>
                }
              />
              <TooltipContent>
                <p>Open {project.title}</p>
              </TooltipContent>
            </Tooltip>
          ) : (
            <span className="size-6 shrink-0" aria-hidden />
          )}

          <div className="shrink-0 text-muted-foreground [&_svg]:size-4">
            <CollapsibleChevronsUpDownIcon duration={0.15} />
          </div>
        </div>
      </div>

      <CollapsibleContent className="overflow-hidden">
        <div className="space-y-4 border-t border-line p-4">
          {project.role && (
            <p className="font-mono text-xs text-muted-foreground">
              <span className="tracking-wider uppercase">Role</span>
              <span className="mx-2" aria-hidden>
                ·
              </span>
              <span className="text-foreground">{project.role}</span>
            </p>
          )}

          {project.description && (
            <div className="typeset typeset-description">
              <Markdown>{project.description}</Markdown>
            </div>
          )}

          {project.skills.length > 0 && (
            <ul className="flex flex-wrap gap-1.5">
              {project.skills.map((skill) => (
                <li key={skill} className="flex">
                  <Tag>{skill}</Tag>
                </li>
              ))}
            </ul>
          )}
        </div>
      </CollapsibleContent>
    </Collapsible>
  )
}

function PeriodValue({ period }: { period: NonNullable<Project["period"]> }) {
  const { start, end } = period

  if (end === start) {
    return <span>{start}</span>
  }

  return (
    <>
      <span>{start}</span>
      <span>—</span>
      {end ? (
        <span>{end}</span>
      ) : (
        <InfinityIcon
          className="size-4 translate-y-[0.5px]"
          aria-label="Present"
        />
      )}
    </>
  )
}

/**
 * A stable 7-character "commit" hash derived from the project id (FNV-1a), so
 * each row reads like a deploy without inventing real commit data.
 */
function buildHash(id: string) {
  let hash = 0x811c9dc5
  for (let i = 0; i < id.length; i++) {
    hash ^= id.charCodeAt(i)
    hash = Math.imul(hash, 0x01000193)
  }
  return (hash >>> 0).toString(16).padStart(8, "0").slice(0, 7)
}
