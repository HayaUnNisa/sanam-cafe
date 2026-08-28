import Camel from './Camel'

type CaravanDividerProps = {
  progress: number
  /** Which leg of the journey this strip represents, 0 (top of page) to 1 (bottom). */
  leg: number
  label?: string
}

/**
 * The site's signature element: a caravan that has walked a little further
 * across the page each time it reappears, so the visitor's own scroll
 * mirrors the camels' progress toward the horizon. Sanam takes its name
 * from the camel's hump — this is that idea, made literal and quiet.
 */
export default function CaravanDivider({ progress, leg, label }: CaravanDividerProps) {
  // Each strip drifts with overall scroll, offset so consecutive strips
  // don't move in lockstep — the caravan reads as continuous, not repeated.
  const drift = ((progress - leg) * 140) % 100
  const camels = Array.from({ length: 7 })

  return (
    <div className="relative w-full overflow-hidden py-10 sm:py-14">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-1/2 h-px bg-ink/15"
      />
      <div
        className="flex items-end gap-10 text-red-brand/70 will-change-transform"
        style={{ transform: `translateX(${-drift}%)` }}
        aria-hidden="true"
      >
        {camels.map((_, i) => (
          <Camel key={i} className="h-6 w-11 shrink-0 sm:h-8 sm:w-14" />
        ))}
        {camels.map((_, i) => (
          <Camel key={`b-${i}`} className="h-6 w-11 shrink-0 sm:h-8 sm:w-14" />
        ))}
      </div>
      {label ? (
        <span className="absolute right-4 top-1/2 -translate-y-1/2 bg-sand-light px-3 font-body text-[11px] uppercase tracking-[0.2em] text-ink/40 sm:right-8">
          {label}
        </span>
      ) : null}
    </div>
  )
}
