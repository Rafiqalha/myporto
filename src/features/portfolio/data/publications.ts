export type Publication = {
  id: string
  /** Title as published (kept in its original language). */
  title: string
  /** English gloss of the title, shown under it. */
  titleEn?: string
  venue: string
  year: string
  /** DOI or article page, once available. */
  link?: string
}

export const PUBLICATIONS: Publication[] = [
  {
    id: "smart-home-iot-ai-2026",
    title:
      "Rancang bangun sistem monitoring dan kontrol smart home berbasis IoT dengan integrasi artificial intelligence dan antarmuka web real-time",
    titleEn:
      "Design of an IoT smart home monitoring and control system with AI integration and a real-time web interface",
    venue: "Maliki Interdisciplinary Journal",
    year: "2026",
  },
  {
    id: "ai-impact-learning-2025",
    title:
      "Analisis dampak penggunaan kecerdasan buatan terhadap pembelajaran dan pola pikir mahasiswa",
    titleEn:
      "The impact of artificial intelligence use on university students' learning and thinking",
    venue: "Maliki Interdisciplinary Journal",
    year: "2025",
  },
  {
    id: "bubble-sort-grades-2025",
    title: "Pengurutan nilai siswa menggunakan algoritma bubble sort",
    titleEn: "Sorting student grades with the bubble sort algorithm",
    venue: "Maliki Interdisciplinary Journal",
    year: "2025",
  },
]
