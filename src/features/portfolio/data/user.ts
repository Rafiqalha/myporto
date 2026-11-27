import type { User } from "@/features/portfolio/types/user"

const OG_TITLE = "Rafiq Alhariri"
const OG_DESCRIPTION =
  "Building Canonicare: physical AI for hospital operations."

export const USER: User = {
  firstName: "Rafiq",
  lastName: "Alhariri Andriansyah",
  displayName: "Rafiq Alhariri",
  username: "Rafiqalha",
  gender: "male",
  pronouns: "he/him",
  bio: "Software engineer building Canonicare: physical AI for hospital operations.",
  taglines: [
    "Building physical AI for hospitals.",
    "Software engineer. AI & data.",
    "1st place, WrecK-IT 7.0 national hackathon.",
    "Chair, Data Science Enthusiast UIN Malang.",
  ],
  address: "Malang, Indonesia",
  // Kept off the public site on purpose. To show it, add the base64 of the
  // E.164 number, e.g. btoa("+6285...").
  phoneNumberB64: undefined,
  emailB64: "bHVoYWxpc2FyYWZhbnN5YWhAZ21haWwuY29t", // base64 encoded
  website: "https://rafiqalha.vercel.app",
  jobTitle: "Software Engineer",
  jobs: [
    {
      title: "Software Engineer",
      company: "Canonicare",
      website: "https://canonicare.com",
      experienceId: "canonicare",
    },
    {
      title: "Chair",
      company: "Data Science Enthusiast UIN Malang",
      experienceId: "dse-uin-malang",
    },
  ],
  about: `- Informatics Engineering student at UIN Maulana Malik Ibrahim Malang, building [Canonicare](#now): physical-AI traceability for hospital operations, starting with surgical instrument sterilization (CSSD).
- I build across the stack: Rust, Go, and Python backends, Next.js and Flutter clients, computer vision, and LLM agents with tools.
- 1st place at the WrecK-IT 7.0 National Hackathon (2026). Chair of Data Science Enthusiast UIN Malang, Microsoft Student Ambassador, and Google Student Ambassador.
`,
  avatar: "/images/avatar.webp",
  avatarMonochrome: "/images/avatar-mono.webp",
  ogImage: `/og/simple?title=${encodeURIComponent(OG_TITLE)}&description=${encodeURIComponent(OG_DESCRIPTION)}`,
  timeZone: "Asia/Jakarta",
  keywords: [
    "Rafiq",
    "Rafiq Alhariri",
    "Rafiq Alhariri Andriansyah",
    "Rafiqalha",
    "Canonicare",
    "UIN Malang",
    "UIN Maulana Malik Ibrahim Malang",
    "software engineer Malang",
    "physical AI",
    "hospital traceability",
  ],
  dateCreated: "2026-11-27", // YYYY-MM-DD
}
