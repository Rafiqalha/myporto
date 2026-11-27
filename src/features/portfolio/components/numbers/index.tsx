import { formatNumber } from "@/utils/format"

import { Panel } from "@/features/portfolio/components/panel"
import { NUMBERS } from "@/features/portfolio/data/numbers"

const ID = "numbers"

export function Numbers() {
  return (
    <Panel id={ID} className="screen-line-bottom-none">
      <div className="h-px" />
      <div className="stripe-divider" />
      <div className="screen-line-bottom h-px" />

      <div className="flex items-center justify-center py-4">
        <h2 className="text-center text-sm/none font-medium tracking-wide text-muted-foreground uppercase">
          By the numbers
        </h2>
      </div>

      <div className="screen-line-bottom h-px" />

      <dl className="grid gap-4 p-4">
        {NUMBERS.map((stat) => (
          <Stat key={stat.label} label={stat.label} value={stat.value} />
        ))}
      </dl>
    </Panel>
  )
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-baseline gap-2">
      {/* The leader is a pseudo-element because a `dl` group may only hold
          `dt` and `dd`, leaving no room for a decorative element. */}
      <dt className="flex flex-1 items-baseline gap-2 text-sm/4 after:flex-1 after:translate-y-0.75 after:border-b after:border-dashed after:border-line">
        {label}
      </dt>
      <dd className="font-mono text-sm/4 font-medium tabular-nums">
        <data value={value}>{formatNumber(value)}</data>
      </dd>
    </div>
  )
}
