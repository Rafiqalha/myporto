/**
 * Deployment-style status shown as a colored dot, mirroring a deploy log:
 * - `live`: shipped and in use.
 * - `building`: actively under development.
 * - `prototype`: working prototype or competition build.
 * - `archived`: no longer maintained.
 */
export type ProjectStatus = "live" | "building" | "prototype" | "archived"

export type Project = {
  /** Stable unique identifier (used as list key/anchor and the build hash). */
  id: string
  title: string
  /** One line shown in the deploy row, before the card is expanded. */
  tagline: string
  status: ProjectStatus
  /** Your role on the project, e.g. "Co-founder" or "Backend engineer". */
  role?: string
  /**
   * Optional project period for display.
   * Use "MM.YYYY" or "YYYY" format. Omit `end` for ongoing projects.
   */
  period?: {
    /** Start date (e.g., "05.2025" or "2025"). */
    start: string
    /** End date; leave undefined for "Present". */
    end?: string
  }
  /** Optional public URL (site, repository, demo, or video). */
  link?: string
  /** Tags/technologies for chips or filtering. */
  skills: string[]
  /** Optional rich description; Markdown and line breaks supported. */
  description?: string
  /** Inline SVG icon, framed in a tile; defaults to a box icon. */
  icon?: React.ReactElement
  /** Whether the project card is expanded by default in the UI. */
  isExpanded?: boolean
}
