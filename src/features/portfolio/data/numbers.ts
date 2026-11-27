import { AWARDS } from "./awards"
import { PROJECTS } from "./projects"
import { PUBLICATIONS } from "./publications"
import { TECH_STACK } from "./tech-stack"

export type NumberStat = {
  label: string
  value: number
}

const HACKATHON_IDS = [
  "wreck-it-7-2026",
  "hackfest-code-for-humanity-2026",
  "imphnen-hackathon-2025",
]

/**
 * Derived from the data files wherever possible, so the numbers never drift
 * from the sections they summarize.
 */
export const NUMBERS: NumberStat[] = [
  {
    label: "Projects built",
    value: PROJECTS.length,
  },
  {
    label: "Hackathon finals",
    value: AWARDS.filter((award) => HACKATHON_IDS.includes(award.id)).length,
  },
  {
    label: "Published papers",
    value: PUBLICATIONS.length,
  },
  {
    label: "Programming languages",
    value: TECH_STACK.filter((item) => item.categories.includes("Language"))
      .length,
  },
]
