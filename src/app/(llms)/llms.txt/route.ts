import { SITE_INFO } from "@/config/site"
import { markdownResponse } from "@/lib/markdown-response"
import { getBlogPosts } from "@/features/doc/data/documents"
import { USER } from "@/features/portfolio/data/user"

const allPosts = getBlogPosts()

const blogSection =
  allPosts.length > 0
    ? `
## Blog

${allPosts.map((item) => `- [${item.metadata.title}](${SITE_INFO.url}/blog/${item.slug}.md): ${item.metadata.description}`).join("\n")}
`
    : ""

const content = `# ${USER.displayName}

> ${USER.bio}

- [About](${SITE_INFO.url}/about.md): Who I am, my tech stack, and how to connect.
- [Now](${SITE_INFO.url}/now.md): What I am building right now, and how far along it is.
- [Projects](${SITE_INFO.url}/projects.md): Everything I have built, with status, role, and stack.
- [Experience](${SITE_INFO.url}/experience.md): Roles in startups, communities, and on campus.
- [Education](${SITE_INFO.url}/education.md): Where I studied and what I led there.
- [Recognition](${SITE_INFO.url}/recognition.md): Hackathons, olympiads, and other awards.
- [Publications](${SITE_INFO.url}/publications.md): Papers I have written.
${allPosts.length > 0 ? `- [Blog](${SITE_INFO.url}/blog.md): Every blog post, newest first, with publish dates.\n` : ""}${blogSection}`

export const revalidate = false
export const dynamic = "force-static"

export async function GET() {
  return markdownResponse(content, { negotiated: true })
}
