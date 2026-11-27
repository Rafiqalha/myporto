import { USER } from "@/features/portfolio/data/user"

import { BlueprintRocket } from "./blueprint-rocket"
import { DiameterDimension } from "./diameter-dimension"
import { HandwrittenArrow, HandwrittenNote } from "./handwritten-note"
import { ProfileTaglines } from "./profile-taglines"

export function ProfileHeader() {
  return (
    <div className="screen-line-top screen-line-bottom grid grid-cols-[auto_1fr] grid-rows-[1fr_auto] overflow-y-clip border-x border-x-line after:z-1">
      <figure className="relative col-span-2 p-2 sm:col-span-1 sm:col-start-2 sm:p-4">
        <BlueprintRocket />

        {/* Needs the wide gutter of xl screens to sit beside the frame. */}
        <HandwrittenNote
          className="bottom-16 left-full hidden w-36 flex-col items-start xl:flex"
          aria-hidden
        >
          <HandwrittenArrow className="-scale-y-100 -rotate-6" />
          <span className="ml-3 -rotate-6">
            scroll to take it apart
            <span className="block" />
            each part is a chapter
          </span>
        </HandwrittenNote>
      </figure>

      <div className="flex flex-col sm:row-span-2 sm:row-start-1">
        <div className="screen-line-top mt-auto shrink-0 border-r border-line">
          <div className="-mx-px my-0 flex outline-none">
            <div className="group/avatar relative z-10 size-30 rounded-full min-[24rem]:size-32 sm:size-40">
              {/* Monochrome by default to match the UI; color on hover. */}
              <img
                className="absolute inset-0 block size-full rounded-[inherit] object-cover select-none"
                src={USER.avatar}
                alt={`Portrait of ${USER.displayName}`}
              />
              <img
                className="absolute inset-0 block size-full rounded-[inherit] object-cover transition-opacity duration-300 ease-out select-none group-hover/avatar:opacity-0"
                src={USER.avatarMonochrome}
                alt=""
                aria-hidden
              />
              <div className="pointer-events-none absolute inset-0 rounded-[inherit] inset-ring-1 inset-ring-foreground dark:inset-ring-foreground/20" />

              {/* The label assumes size-40 (sm+); the gutter fits it from lg. */}
              <DiameterDimension
                className="-z-1 hidden lg:block"
                diameter={160}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col">
        <div className="z-1 mt-auto border-t border-line">
          <div className="flex -translate-x-px items-center gap-2 pl-4">
            <h1 className="-translate-y-px text-3xl/none font-medium tracking-tight">
              {USER.displayName}
            </h1>
          </div>

          <ProfileTaglines className="h-12.5 border-t border-line py-1 pl-4 sm:h-9">
            {USER.taglines}
          </ProfileTaglines>
        </div>
      </div>
    </div>
  )
}
