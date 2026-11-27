import { markdownResponse } from "@/lib/markdown-response"
import { PROJECTS } from "@/features/portfolio/data/projects"

const content = `# Projects

${PROJECTS.map((item) => {
  const meta = [
    `Status: ${item.status}`,
    item.role && `Role: ${item.role}`,
    item.period &&
      `Period: ${item.period.start} - ${item.period.end || "Present"}`,
    item.link && `URL: ${item.link}`,
  ]
    .filter(Boolean)
    .join(" | ")
  const skills = `\n\nSkills: ${item.skills.join(", ")}`
  const description = item.description ? `\n\n${item.description.trim()}` : ""
  return `## ${item.title}\n\n${item.tagline}\n\n${meta}${skills}${description}`
}).join("\n\n")}
`

export const revalidate = false
export const dynamic = "force-static"

export async function GET() {
  return markdownResponse(content)
}
