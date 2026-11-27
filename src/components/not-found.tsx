import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Dimension,
  DimensionExtensionLine,
  DimensionLine,
} from "@/components/dimension"

export function NotFound() {
  return (
    <div className="grid min-h-svh place-items-center py-6">
      <section className="flex flex-col items-center gap-6">
        <p className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
          Lost in orbit
        </p>

        <div className="relative">
          <h1 className="font-mono text-8xl font-medium tabular-nums">404</h1>

          <Dimension className="absolute inset-x-0 -bottom-6 h-4">
            <DimensionExtensionLine className="inset-y-0 left-0" />
            <DimensionExtensionLine className="inset-y-0 right-0" />
            <DimensionLine className="absolute inset-x-0 top-1/2 -translate-y-1/2" />
          </Dimension>
        </div>

        <p className="mt-4 max-w-xs text-center text-balance text-muted-foreground">
          This page is not on the drawing. Head back to the launch pad.
        </p>

        <Button
          variant="eink"
          nativeButton={false}
          render={
            <Link href="/">
              Go to Home
              <ArrowRightIcon />
            </Link>
          }
        />
      </section>
    </div>
  )
}
