export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink">
      <img
        src="/images/hero-tray.jpg"
        alt="Espresso, water, and dates served on an oak Sanam tray beside the shop's red 'Sanam' print"
        className="absolute inset-0 h-full w-full object-cover object-[65%_30%] opacity-90"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/10" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-transparent to-transparent" />

      <div className="relative mx-auto w-full max-w-6xl px-6 pb-20 pt-40 sm:px-10 sm:pb-28">
        <p className="mb-5 font-body text-sm uppercase tracking-[0.35em] text-oak animate-rise">
          قهوة مختصة &middot; Specialty Coffee &middot; Riyadh
        </p>
        <h1 className="max-w-3xl font-display text-5xl font-medium leading-[1.05] text-sand-light animate-rise sm:text-7xl [animation-delay:100ms]">
          A cup, <span className="italic text-oak">slowed</span> down.
        </h1>
        <p className="mt-6 max-w-xl font-body text-lg leading-relaxed text-sand-dark/90 animate-rise [animation-delay:200ms]">
          Sanam takes its name from the camel's hump — the part built for the
          long, unhurried journey. We roast, pour, and pace every visit the
          same way.
        </p>
        <div className="mt-9 flex flex-wrap gap-4 animate-rise [animation-delay:300ms]">
          <a
            href="#ritual"
            className="rounded-full bg-red-brand px-7 py-3 font-body text-sm font-semibold text-sand-light transition-colors hover:bg-red-bright"
          >
            See the Menu
          </a>
          <a
            href="#visit"
            className="rounded-full border border-sand-light/40 px-7 py-3 font-body text-sm font-semibold text-sand-light transition-colors hover:border-sand-light hover:bg-sand-light/10"
          >
            Visit the Shop
          </a>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-sand-light/60 sm:flex"
      >
        <span className="font-body text-[11px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="h-8 w-px animate-pulse bg-sand-light/50" />
      </div>
    </section>
  )
}
