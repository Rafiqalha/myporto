import { markdownResponse } from "@/lib/markdown-response"
import { NOW } from "@/features/portfolio/data/now"

const STATE_LABELS = {
  done: "Done",
  active: "In progress",
  next: "Next",
} as const

const content = `# Now building: ${NOW.title}

> ${NOW.tagline}

${NOW.summary}

- Role: ${NOW.role}
- Since: ${NOW.since}
- Website: ${NOW.link}

## Pipeline

${NOW.steps.map((step, index) => `${index + 1}. ${step.title} (${STATE_LABELS[step.state]}): ${step.detail}`).join("\n")}
`

export const revalidate = false
export const dynamic = "force-static"

export async function GET() {
  return markdownResponse(content)
}
