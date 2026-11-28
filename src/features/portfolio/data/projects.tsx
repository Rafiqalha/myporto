import type { Project } from "../types/projects"

/**
 * Most important first. Canonicare is also featured in the "Now" panel, so it
 * stays at the top of the deploy log.
 *
 * `period` is optional: fill it in once you have the dates and the row shows
 * it.
 *
 * Add a `link` once a project has a public repo, demo, or video: the row
 * shows an "Open" action only when one is set.
 */
export const PROJECTS: Project[] = [
  {
    id: "canonicare",
    title: "Canonicare",
    tagline: "Physical-AI traceability for hospital operations",
    status: "building",
    role: "Software Engineer",
    period: {
      start: "2026",
    },
    link: "https://canonicare.com",
    skills: [
      "Startup",
      "Computer Vision",
      "Agentic AI",
      "LLM",
      "Mobile",
      "Dashboard",
    ],
    description: `AI-native traceability for hospital operations, starting with CSSD: tracking surgical instruments through sterilization using a phone camera and computer vision.
- Running a pilot with a hospital CSSD team on an interim loan and return log built from interviews with their staff.
- Building the loan flow first, as a mobile app plus a semi-autonomous agentic dashboard.
- The agent is built like a harness with tools and actions, not just summaries.`,
    isExpanded: true,
  },
  {
    id: "tuturloka",
    title: "Tuturloka",
    tagline: "Digital innovation entry, BUDAYA GO! 2026",
    status: "building",
    period: {
      start: "2026",
    },
    link: "https://tuturloka.com",
    skills: ["Digital Innovation", "Culture", "Pitch"],
    description: `Entry in the Digital Innovation track of BUDAYA GO! 2026, heading to the Showcase in Jakarta on 18–19 December 2026.`,
  },
  {
    id: "agrisense",
    title: "AgriSense",
    tagline: "Digital farming assistant on WhatsApp",
    status: "prototype",
    role: "Backend & AI",
    skills: ["Rust", "Axum", "PostgreSQL", "Redis", "NATS", "WhatsApp"],
    description: `Backend and AI integration for a farming assistant that farmers reach through WhatsApp.
- Conversational AI, image analysis, and agricultural services behind one chat.
- Event-driven Rust services on Axum with NATS, PostgreSQL, and Redis.`,
  },
  {
    id: "atsar",
    title: "ATSAR",
    tagline: "Reference search with source tracking and validation",
    status: "prototype",
    link: "https://atsarai.com",
    skills: ["Next.js", "TypeScript", "PostgreSQL", "MCP"],
    description: `Interface and services for searching references and knowledge, with source tracking and content validation exposed over MCP.`,
  },
  {
    id: "scout-os",
    title: "Scout OS",
    tagline: "Gamified learning platform for Scouts (Pramuka)",
    status: "prototype",
    skills: ["Go", "Gin", "Flutter", "PostgreSQL", "Gamification"],
    description: `Learning services, user authentication, and gamified learning progression for Scout members.`,
  },
  {
    id: "mbgbrain",
    title: "MBGBrain",
    tagline: "Supplier matching and nutrition assistant",
    status: "prototype",
    skills: ["Laravel", "Vue", "FastAPI", "RAG"],
    description: `Criteria-based supplier matching for nutrition services, plus an exploratory RAG assistant for nutrition information.`,
  },
  {
    id: "nexus",
    title: "Nexus",
    tagline: "Native SDK prototype for identity checks",
    status: "prototype",
    skills: ["C++20", "Kotlin", "JNI", "CameraX", "Android"],
    description: `Native C++ SDK prototype and Android app for the camera flow and image quality checks in identity verification.`,
  },
  {
    id: "central-melon",
    title: "Central Melon",
    tagline: "Leaf-image classifier for plant health",
    status: "prototype",
    skills: ["Python", "FastAPI", "Flutter", "TensorFlow", "MobileNetV2"],
    description: `Classifies plant condition from leaf images with MobileNetV2 and delivers the analysis to a Flutter mobile app.`,
  },
]
