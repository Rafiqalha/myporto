import { markdownResponse } from "@/lib/markdown-response"
import { PUBLICATIONS } from "@/features/portfolio/data/publications"

const content = `# Publications

${PUBLICATIONS.map((item) => {
  const title = item.link ? `[${item.title}](${item.link})` : item.title
  const gloss = item.titleEn ? ` (${item.titleEn})` : ""
  return `- ${title}${gloss}. ${item.venue}, ${item.year}.`
}).join("\n")}
`

export const revalidate = false
export const dynamic = "force-static"

export async function GET() {
  return markdownResponse(content)
}
