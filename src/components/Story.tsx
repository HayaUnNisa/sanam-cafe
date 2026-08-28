export default function Story() {
  return (
    <section id="story" className="bg-ink py-24 text-sand-light sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 px-6 sm:grid-cols-2 sm:items-center sm:gap-16 sm:px-10">
        <div className="relative aspect-[4/5] overflow-hidden rounded-sm sm:order-2">
          <img
            src="/images/camel-art.jpg"
            alt="Framed artwork of a camel caravan crossing the desert, hung above a Sanam lounge seat"
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>

        <div className="sm:order-1">
          <p className="mb-3 font-body text-sm uppercase tracking-[0.3em] text-oak">Why Sanam</p>
          <h2 className="font-display text-4xl font-medium leading-tight sm:text-5xl">
            The hump carries the reserve
            <span className="text-oak">.</span>
          </h2>
          <p className="mt-6 font-body text-[17px] leading-relaxed text-sand-dark/85">
            A camel's hump isn't for water — it's stored fat, energy set aside
            for the stretches between wells. We built Sanam on the same
            principle: nothing rushed, nothing served before it's ready.
            Beans rest before they're roasted. Roasts rest before they're
            brewed. And you're welcome to rest a while too.
          </p>
          <p className="mt-4 font-body text-[17px] leading-relaxed text-sand-dark/85">
            The caravan on our wall is the same one that walks this page —
            a small reminder that good things arrive on their own schedule.
          </p>
        </div>
      </div>
    </section>
  )
}
