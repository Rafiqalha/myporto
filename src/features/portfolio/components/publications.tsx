import { ArrowUpRightIcon, FileTextIcon } from "lucide-react"

import { IconTile } from "@/components/ui/icon-tile"
import {
  Panel,
  PanelHeader,
  PanelTitle,
  PanelTitleSup,
} from "@/features/portfolio/components/panel"
import { PanelTitleCopy } from "@/features/portfolio/components/panel-title-copy"
import type { Publication } from "@/features/portfolio/data/publications"
import { PUBLICATIONS } from "@/features/portfolio/data/publications"

const ID = "publications"

export function Publications() {
  return (
    <Panel id={ID}>
      <PanelHeader>
        <PanelTitle>
          <a href={`#${ID}`}>Publications</a>
          <PanelTitleSup>({PUBLICATIONS.length})</PanelTitleSup>
          <PanelTitleCopy id={ID} />
        </PanelTitle>
      </PanelHeader>

      <ul>
        {PUBLICATIONS.map((publication) => (
          <li
            key={publication.id}
            className="border-b border-line last:border-none"
          >
            <PublicationItem publication={publication} />
          </li>
        ))}
      </ul>
    </Panel>
  )
}

function PublicationItem({ publication }: { publication: Publication }) {
  const title = (
    <>
      {publication.link && <span className="absolute inset-0" aria-hidden />}
      {publication.title}
    </>
  )

  return (
    <div className="relative flex items-center pr-4 hover:bg-accent-muted">
      <IconTile className="mx-4">
        <FileTextIcon />
      </IconTile>

      <div className="flex-1 space-y-1 border-l border-dashed border-line p-4">
        <h3 className="leading-snug font-medium text-balance" lang="id">
          {publication.link ? (
            <a href={publication.link} target="_blank" rel="noopener">
              {title}
            </a>
          ) : (
            title
          )}
        </h3>

        {publication.titleEn && (
          <p className="text-sm text-balance text-muted-foreground">
            {publication.titleEn}
          </p>
        )}

        <p className="font-mono text-xs text-muted-foreground">
          {publication.venue} · {publication.year}
        </p>
      </div>

      {publication.link && (
        <ArrowUpRightIcon className="size-4 text-muted-foreground" />
      )}
    </div>
  )
}
