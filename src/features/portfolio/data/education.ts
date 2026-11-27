import type { Education } from "@/features/portfolio/types/education"

export const EDUCATION: Education[] = [
  {
    id: "uin-malang",
    school: "UIN Maulana Malik Ibrahim Malang",
    degree: "Bachelor's degree",
    fieldOfStudy: "Informatics Engineering",
    period: {
      start: "2024",
    },
    description: `- Informatics Engineering (S1), class of 2024.
- Chair of Data Science Enthusiast UIN Malang and lab assistant for Algorithms & Programming.
- Author in the Maliki Interdisciplinary Journal (see Publications).`,
    skills: [
      "Algorithms",
      "Software Engineering",
      "Data Science",
      "Machine Learning",
      "Databases",
      "Research Writing",
    ],
    isExpanded: true,
  },
  {
    id: "ma-maarif-nu-5-sekampung",
    school: "MA Ma'arif NU 5 Sekampung",
    period: {
      start: "2021",
      end: "2024",
    },
    description: `- Led the Scout council (Ketua Dewan Ambalan Pramuka), the Physics Olympiad team, and the IT Club.
- Vice Chair of the IPNU student organization.
- Honorable Mention, Regency Physics Olympiad (2023).
- Took part in Raimuna Daerah VI Lampung (2023).`,
    skills: ["Leadership", "Physics", "Scouting", "Organizing"],
  },
  {
    id: "mts-maarif-nu-5-sekampung",
    school: "MTs Ma'arif NU 5 Sekampung",
    period: {
      start: "2018",
      end: "2021",
    },
    description: `- Secretary of the Scouts and of the Student Council (OSIS), 2019–2020.
- Honorable Mention, Regency Biology Olympiad (2020).`,
    skills: ["Biology", "Scouting", "Organizing"],
  },
]
