export type NowStepState = "done" | "active" | "next"

export type NowStep = {
  title: string
  detail: string
  state: NowStepState
}

/**
 * What I am building right now, shown as a build pipeline. Update the step
 * states as the work moves: the panel is meant to change often.
 */
export const NOW = {
  projectId: "canonicare",
  title: "Canonicare",
  tagline: "Physical-AI traceability for hospital operations.",
  summary:
    "Canonicare follows surgical instruments through the hospital sterilization loop (CSSD) with a phone camera, computer vision, and an AI agent that takes real actions instead of only writing summaries.",
  link: "https://canonicare.com",
  linkLabel: "canonicare.com",
  since: "2026",
  role: "Software Engineer",
  steps: [
    {
      title: "Customer discovery",
      detail: "Interviews with a hospital CSSD team to map the loan loop.",
      state: "done",
    },
    {
      title: "Pilot running",
      detail: "Interim loan and return log in daily use by the CSSD team.",
      state: "done",
    },
    {
      title: "Loan flow",
      detail: "Mobile app plus a semi-autonomous agentic dashboard.",
      state: "active",
    },
    {
      title: "Vision tracking",
      detail: "Identify instrument sets from the phone camera.",
      state: "next",
    },
  ] satisfies NowStep[],
}
