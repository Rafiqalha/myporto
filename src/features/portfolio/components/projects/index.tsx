import { CollapsibleList } from "@/components/collapsible-list"
import {
  Panel,
  PanelHeader,
  PanelTitle,
  PanelTitleSup,
} from "@/features/portfolio/components/panel"
import { PanelTitleCopy } from "@/features/portfolio/components/panel-title-copy"
import { PROJECTS } from "@/features/portfolio/data/projects"

import { ProjectItem } from "./project-item"

const ID = "projects"

export function Projects() {
  return (
    <Panel id={ID}>
      <PanelHeader className="flex items-end justify-between gap-4">
        <PanelTitle>
          <a href={`#${ID}`}>Projects</a>
          <PanelTitleSup>({PROJECTS.length})</PanelTitleSup>
          <PanelTitleCopy id={ID} />
        </PanelTitle>

        <p className="pb-1.5 font-mono text-xs tracking-wider text-muted-foreground uppercase max-sm:hidden">
          Deploy log
        </p>
      </PanelHeader>

      <CollapsibleList
        items={PROJECTS}
        max={5}
        keyExtractor={(project) => project.id}
        renderItem={(project) => <ProjectItem project={project} />}
      />
    </Panel>
  )
}
