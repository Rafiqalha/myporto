import type { Metadata, Route } from "next"

import type { NavItem } from "@/types/nav"
import { SOCIAL } from "@/features/portfolio/data/social-links"
import { USER } from "@/features/portfolio/data/user"

export const SITE_INFO = {
  name: USER.displayName,
  /** Set NEXT_PUBLIC_APP_URL in production (e.g. your custom domain). */
  url: process.env.NEXT_PUBLIC_APP_URL || USER.website,
  ogImage: USER.ogImage,
  description: USER.bio,
  keywords: USER.keywords,
}

// Metadata merges shallowly, so a page's openGraph must spread this to keep it.
export const SITE_OPEN_GRAPH = {
  siteName: SITE_INFO.name,
  url: "/",
  type: "profile",
  locale: "en_US",
  firstName: USER.firstName,
  lastName: USER.lastName,
  username: USER.username,
  gender: USER.gender,
  images: [
    {
      url: SITE_INFO.ogImage,
      width: 1200,
      height: 630,
      alt: SITE_INFO.name,
    },
  ],
} satisfies Metadata["openGraph"]

export const META_THEME_COLORS = {
  light: "#ffffff",
  dark: "#09090b",
}

export const MAIN_NAV: NavItem<Route>[] = [
  { title: "Now", href: "/#now" },
  { title: "Projects", href: "/#projects" },
  { title: "Experience", href: "/#experience" },
]

/** Shown in the nav only once the first post is published. */
export const BLOG_NAV_ITEM: NavItem<Route> = { title: "Blog", href: "/blog" }

export const MOBILE_NAV: NavItem<Route>[] = [
  {
    title: "Home",
    href: "/",
  },
  ...MAIN_NAV,
]

export const GITHUB_USERNAME = SOCIAL.github.handle

/** Where this site's source lives. Update if you push it under another name. */
export const SOURCE_CODE_GITHUB_REPO = `${GITHUB_USERNAME}/myporto`
export const SOURCE_CODE_GITHUB_URL = `https://github.com/${SOURCE_CODE_GITHUB_REPO}`

/**
 * This site is a fork of chanhdai.com (MIT). Keep the credit: the MIT license
 * requires the original copyright notice, and it is kind.
 */
export const BASED_ON = {
  name: "chanhdai.com",
  url: "https://github.com/ncdai/chanhdai.com",
  license: "MIT License",
}

export const UTM_PARAMS = {
  utm_source: getHostname(SITE_INFO.url),
}

function getHostname(url: string) {
  try {
    return new URL(url).hostname
  } catch {
    return url
  }
}
