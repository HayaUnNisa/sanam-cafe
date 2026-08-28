const HOURS: [string, string][] = [
  ['Saturday – Wednesday', '3:00 PM – 1:00 AM'],
  ['Thursday – Friday', '3:00 PM – 2:00 AM'],
]

export default function Visit() {
  return (
    <section id="visit" className="bg-sand-dark/40 py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 px-6 sm:grid-cols-2 sm:gap-16 sm:px-10">
        <div>
          <p className="mb-3 font-body text-sm uppercase tracking-[0.3em] text-red-brand">Visit</p>
          <h2 className="font-display text-4xl font-medium leading-tight text-ink sm:text-5xl">
            Come sit with us.
          </h2>

          <dl className="mt-10 space-y-6">
            <div>
              <dt className="font-body text-sm uppercase tracking-[0.2em] text-ink/50">Address</dt>
              <dd className="mt-1 font-display text-lg text-ink">
                Sanam Specialty Coffee, Riyadh, Saudi Arabia
              </dd>
            </div>
            <div>
              <dt className="font-body text-sm uppercase tracking-[0.2em] text-ink/50">Hours</dt>
              <dd className="mt-2 space-y-1">
                {HOURS.map(([days, time]) => (
                  <div key={days} className="flex justify-between gap-6 font-body text-[15px] text-ink/80 sm:max-w-sm">
                    <span>{days}</span>
                    <span className="font-medium text-ink">{time}</span>
                  </div>
                ))}
              </dd>
            </div>
            <div>
              <dt className="font-body text-sm uppercase tracking-[0.2em] text-ink/50">Reach us</dt>
              <dd className="mt-1 font-body text-[15px] text-ink/80">
                <a href="tel:+966000000000" className="hover:text-red-brand">+966 00 000 0000</a>
                <span className="mx-2 text-ink/30">&middot;</span>
                <a href="https://instagram.com" className="hover:text-red-brand">@sanam.coffee</a>
              </dd>
            </div>
          </dl>

          <a
            href="https://maps.google.com"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-red-brand px-7 py-3 font-body text-sm font-semibold text-sand-light transition-colors hover:bg-red-bright"
          >
            Get Directions
          </a>
        </div>

        <div className="aspect-[4/3] w-full overflow-hidden rounded-sm sm:aspect-auto">
          <iframe
            title="Sanam location map"
            className="h-full w-full min-h-[320px] grayscale-[20%]"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps?q=Riyadh%2C%20Saudi%20Arabia&output=embed"
          />
        </div>
      </div>
    </section>
  )
}
