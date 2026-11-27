export type User = {
  firstName: string
  lastName: string
  /** Preferred public-facing name */
  displayName: string
  /** Handle/username used in links or mentions */
  username: string
  gender: "male" | "female" | "non-binary"
  /** e.g. "he/him", "she/her", "they/them" */
  pronouns: string
  bio: string
  /** Short phrases about the person, swapped in the profile header */
  taglines: string[]
  /** General location for display (city level, never a street address) */
  address: string
  /**
   * Optional. E.164 format, base64 encoded. Leave undefined to keep the phone
   * number off the public site and out of the vCard.
   */
  phoneNumberB64?: string
  /** base64 encoded, revealed on click to keep scrapers away */
  emailB64: string
  /** Personal/homepage URL */
  website: string
  /** Primary/current role shown on profile */
  jobTitle: string
  /** Roles highlighted in the overview, newest first */
  jobs: {
    title: string
    company: string
    website?: string
    experienceId?: string
  }[]
  /** Rich about section; supports Markdown */
  about: string
  /** Public path or URL to the full-color avatar */
  avatar: string
  /** Grayscale avatar, shown by default in the Geist-style monochrome UI */
  avatarMonochrome: string
  /** Open Graph image URL for social sharing */
  ogImage: string
  /** SEO keywords list for metadata */
  keywords: string[]
  /** Time zone in IANA format (e.g., "Asia/Jakarta") */
  timeZone: string
  /** Profile/site start date in YYYY-MM-DD */
  dateCreated: string
}
