type RitualItem = {
  arabic: string
  name: string
  description: string
  image: string
  alt: string
}

const ITEMS: RitualItem[] = [
  {
    arabic: 'إسبريسو',
    name: 'Espresso, Poured Slowly',
    description:
      'Served the traditional way — a single shot, a glass of water, and a moment before you touch either.',
    image: '/images/hero-tray.jpg',
    alt: 'A single espresso in a Sanam cup on a saucer with Arabic calligraphy',
  },
  {
    arabic: 'مثلج',
    name: 'Iced Specialty',
    description:
      'Cold brew and iced pour-overs, built for Riyadh afternoons — dark, unsweetened, and over hand-cracked ice.',
    image: '/images/iced-coffee.jpg',
    alt: 'Iced specialty coffee in a Sanam cup',
  },
  {
    arabic: 'ضيافة',
    name: 'The Hospitality Tray',
    description:
      'Dallah-brewed qahwa, dates, and dark chocolate — the tray we send out when we mean "welcome."',
    image: '/images/sweets-tray.jpg',
    alt: 'A hospitality tray with qahwa cups, dates, and chocolate-dipped pastry',
  },
]

export default function Ritual() {
  return (
    <section id="ritual" className="mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-32">
      <div className="mb-14 max-w-2xl">
        <p className="mb-3 font-body text-sm uppercase tracking-[0.3em] text-red-brand">The Ritual</p>
        <h2 className="font-display text-4xl font-medium leading-tight text-ink sm:text-5xl">
          Three ways we ask you to slow down.
        </h2>
      </div>

      <div className="grid gap-10 sm:grid-cols-3">
        {ITEMS.map((item) => (
          <article key={item.name} className="group">
            <div className="relative mb-5 aspect-[4/5] overflow-hidden rounded-sm bg-oak/20">
              <img
                src={item.image}
                alt={item.alt}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                loading="lazy"
              />
              <span className="absolute left-4 top-4 font-arabic text-2xl text-sand-light drop-shadow">
                {item.arabic}
              </span>
            </div>
            <h3 className="font-display text-xl font-medium text-ink">{item.name}</h3>
            <p className="mt-2 font-body text-[15px] leading-relaxed text-ink/70">{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
