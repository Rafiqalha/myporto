import Link from "next/link"

import { BASED_ON, SOURCE_CODE_GITHUB_URL } from "@/config/site"
import type { BuildInfo } from "@/lib/build-info"
import { getBuildInfo, getStack } from "@/lib/build-info"
import { cn } from "@/lib/utils"
import { SiteFooterInteractiveLogotype } from "@/components/site-footer-brand"
import { NOW } from "@/features/portfolio/data/now"
import { SOCIAL_LINKS } from "@/features/portfolio/data/social-links"
import { USER } from "@/features/portfolio/data/user"

// Imported here rather than through `@/config/site`, which client components
// pull in, to keep the manifest out of client bundles.
import packageJson from "../../package.json"
import { SiteMark } from "./site-mark"
import { SiteSignature } from "./site-signature"

const SITE_SUBTITLE = packageJson.description

/** The footer is the drawing's title block: who drew it, which revision. */
export function SiteFooterCad() {
  const build = getBuildInfo()
  const stack = getStack()

  return (
    <footer className="max-w-screen overflow-x-clip px-2">
      <div className="mx-auto border-x border-x-line group-has-data-[slot=layout-wide]/layout:container md:max-w-3xl">
        <div className="screen-line-top screen-line-bottom before:z-1">
          <div className="stripe-divider h-12" />
        </div>

        <div className="relative">
          <div className="screen-line-bottom flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 px-4 py-3">
            <span className="text-3xl/none font-medium text-background [-webkit-text-stroke:1px_var(--foreground)] [paint-order:stroke_fill]">
              {USER.displayName}
            </span>
            <span className="text-sm text-muted-foreground">
              {SITE_SUBTITLE}
            </span>
          </div>

          <dl className="grid grid-cols-2 gap-px bg-line font-mono md:grid-cols-4">
            <Field label="Drawn by">
              <a
                className="link-underline"
                href={SOCIAL_LINKS[0]?.href}
                target="_blank"
                rel="noopener"
              >
                @{USER.username}
              </a>
            </Field>

            <Field label="Build">
              <BuildValue build={build} />
            </Field>

            <Field label="Date">
              <time dateTime={build.date}>{build.date}</time>
            </Field>

            <Field label="Status">
              <Link className="link-underline" href="/#now">
                Building {NOW.title}
              </Link>
            </Field>

            <Field label="Deployed on">
              <span className="font-sans" aria-hidden>
                ▲
              </span>
              <span className="sr-only">Vercel</span>
            </Field>

            <Field label="Source code">
              <a
                className="link-underline"
                href={SOURCE_CODE_GITHUB_URL}
                target="_blank"
                rel="noopener"
              >
                GitHub
              </a>
            </Field>

            <Field label="Based on">
              <a
                className="link-underline"
                href={BASED_ON.url}
                target="_blank"
                rel="noopener"
              >
                {BASED_ON.name}
              </a>
              <span className="text-muted-foreground">
                {" "}
                ({BASED_ON.license})
              </span>
            </Field>

            <Field label="Typeface">
              <a
                className="link-underline"
                href="https://vercel.com/font"
                target="_blank"
                rel="noopener"
              >
                Geist
              </a>
            </Field>

            <Field className="col-span-2" label="Stack">
              <ul className="flex flex-col gap-1">
                {stack.map(({ name, version }) => (
                  <li key={name}>
                    {name}@{version}
                  </li>
                ))}
              </ul>
            </Field>

            <Field label="Links">
              <ul className="flex flex-col gap-1">
                {SOCIAL_LINKS.map((link) => (
                  <li key={link.name}>
                    <a
                      className="link-underline"
                      href={link.href}
                      target="_blank"
                      rel="noopener"
                    >
                      {link.title}
                    </a>
                  </li>
                ))}
                <li>
                  <a className="link-underline" href="/vcard">
                    vCard
                  </a>
                </li>
              </ul>
            </Field>

            <Field label="For agents">
              <ul className="flex flex-col gap-1">
                <li>
                  <a
                    className="link-underline"
                    href="/llms.txt"
                    target="_blank"
                    rel="noopener"
                  >
                    llms.txt
                  </a>
                </li>
                <li>
                  <a
                    className="link-underline"
                    href="/index.md"
                    target="_blank"
                    rel="noopener"
                  >
                    index.md
                  </a>
                </li>
              </ul>
            </Field>

            <Field className="col-span-2 md:col-span-4" label="Signed off">
              <div className="flex items-end justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <SiteSignature className="w-32 self-start text-blue-900 dark:text-foreground" />
                  <span className="border-t border-line pt-2 font-sans text-sm/none font-medium tracking-wide uppercase">
                    {USER.firstName} {USER.lastName}
                  </span>
                </div>
                <SiteMark className="h-8 shrink-0 text-foreground" />
              </div>
            </Field>
          </dl>
        </div>
      </div>

      <SiteFooterInteractiveLogotype />

      <div className="h-(--fade-bottom-height)" />
      <div className="pb-[env(safe-area-inset-bottom,0)]" />
    </footer>
  )
}

function BuildValue({ build }: { build: BuildInfo }) {
  if (!build.commitShortSha) {
    return <span className="text-muted-foreground">local</span>
  }

  return (
    <>
      {build.commitUrl ? (
        <a
          className="link-underline"
          href={build.commitUrl}
          target="_blank"
          rel="noopener"
        >
          {build.commitShortSha}
        </a>
      ) : (
        build.commitShortSha
      )}

      {build.environment !== "production" && (
        <span className="text-muted-foreground">
          {" "}
          ({build.environment === "development" ? "local" : build.environment})
        </span>
      )}
    </>
  )
}

function Field({
  className,
  label,
  children,
}: {
  className?: string
  label: string
  children: React.ReactNode
}) {
  return (
    <div
      className={cn(
        "flex min-w-0 flex-col gap-1 bg-background px-4 py-3",
        className
      )}
    >
      <dt className="text-[0.625rem]/4 font-medium tracking-wider text-muted-foreground uppercase">
        {label}
      </dt>
      <dd className="flex-1 text-sm">{children}</dd>
    </div>
  )
}
