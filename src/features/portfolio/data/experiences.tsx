import {
  CodeXmlIcon,
  FlaskConicalIcon,
  GraduationCapIcon,
  UsersIcon,
} from "lucide-react"

import type { Experience } from "@/features/portfolio/types/experiences"

/**
 * Newest first. Add `companyLogo` (a path under /public or an absolute URL)
 * to replace the dot with a logo.
 */
export const EXPERIENCES: Experience[] = [
  {
    id: "canonicare",
    companyName: "Canonicare",
    companyWebsite: "https://canonicare.com",
    location: "Indonesia",
    positions: [
      {
        id: "canonicare-engineer",
        title: "Software Engineer",
        employmentPeriod: {
          start: "2026",
        },
        icon: <CodeXmlIcon />,
        description: `- Working on an AI-native traceability startup for hospital operations, starting with CSSD (surgical instrument sterilization).
- Running a pilot with a hospital CSSD team on an interim loan and return log designed from interviews with their staff.
- Building the loan flow first: a mobile app plus a semi-autonomous agentic dashboard.`,
        skills: [
          "Computer Vision",
          "Agentic AI",
          "Product Discovery",
          "Customer Interviews",
        ],
        isExpanded: true,
      },
    ],
    isCurrentEmployer: true,
  },
  {
    id: "dse-uin-malang",
    companyName: "Data Science Enthusiast UIN Malang",
    location: "Malang, Indonesia",
    positions: [
      {
        id: "dse-chair",
        title: "Chair",
        employmentPeriod: {
          start: "2026",
        },
        icon: <UsersIcon />,
        description: `- Lead the community: coordinate learning activities and collaborative project development.`,
        skills: ["Leadership", "Community", "Data Science"],
      },
      {
        id: "dse-rnd",
        title: "Research & Development Member",
        employmentPeriod: {
          start: "2025",
          end: "2026",
        },
        icon: <FlaskConicalIcon />,
        description: `- Explored ideas and developed learning projects for the community.`,
        skills: ["Research", "Prototyping"],
      },
    ],
    isCurrentEmployer: true,
  },
  {
    id: "uin-malang-lab",
    companyName: "UIN Maulana Malik Ibrahim Malang",
    companyWebsite: "https://uin-malang.ac.id",
    location: "Malang, Indonesia",
    positions: [
      {
        id: "lab-assistant",
        title: "Lab Assistant, Algorithms & Programming",
        employmentPeriod: {
          start: "2026",
        },
        icon: <CodeXmlIcon />,
        description: `- Guide practicum sessions and help students work through programming problems.`,
        skills: ["Algorithms", "Teaching", "Mentoring"],
      },
    ],
    isCurrentEmployer: true,
  },
  {
    id: "microsoft-student-ambassador",
    companyName: "Microsoft Student Ambassadors",
    positions: [
      {
        id: "msa",
        title: "Student Ambassador",
        employmentPeriod: {
          start: "09.2026",
        },
        icon: <GraduationCapIcon />,
        description: `- Learn and share Microsoft technologies with the student community.`,
        skills: ["Community", "Cloud", "AI"],
      },
    ],
    isCurrentEmployer: true,
  },
  {
    id: "google-student-ambassador",
    companyName: "Google Student Ambassador",
    positions: [
      {
        id: "gsa",
        title: "Student Ambassador",
        employmentPeriod: {
          start: "2026",
        },
        icon: <GraduationCapIcon />,
        description: `- Selected to represent UIN Malang students in Google's ambassador program.`,
        skills: ["Community", "AI"],
      },
    ],
    isCurrentEmployer: true,
  },
]
