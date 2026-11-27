import { addQueryParams } from "@/utils/url"

import { UTM_PARAMS } from "@/config/site"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { GitHubIcon } from "@/components/icons"
import { SOCIAL } from "@/features/portfolio/data/social-links"

export function NavItemGitHub() {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            className="border-none"
            variant="ghost"
            size="icon-sm"
            nativeButton={false}
            render={
              <a
                href={addQueryParams(SOCIAL.github.href, UTM_PARAMS)}
                target="_blank"
                rel="noopener"
              >
                <GitHubIcon />
                <span className="sr-only">GitHub</span>
              </a>
            }
          />
        }
      />
      <TooltipContent>GitHub (@{SOCIAL.github.handle})</TooltipContent>
    </Tooltip>
  )
}
