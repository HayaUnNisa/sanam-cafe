type GalleryImage = {
  src: string
  alt: string
  span?: string
}

const IMAGES: GalleryImage[] = [
  {
    src: '/images/interior-window.jpg',
    alt: 'Window-side seating with a live-edge oak counter overlooking the street',
    span: 'sm:col-span-2',
  },
  {
    src: '/images/lounge-table.jpg',
    alt: 'A walnut coffee table styled with dried pampas grass, pink chrysanthemums, and a reed diffuser',
  },
  {
    src: '/images/iced-duo.jpg',
    alt: 'Two iced Sanam coffees and a dusted dessert on a wooden tray',
  },
  {
    src: '/images/interior-night.jpg',
    alt: 'The communal oak table at night, pendant lights lit above it',
    span: 'sm:col-span-2',
  },
  {
    src: '/images/storefront.jpg',
    alt: "Sanam's storefront at night, string lights strung across the facade",
  },
]

export default function Gallery() {
  return (
    <section id="gallery" className="mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-32">
      <div className="mb-14 max-w-2xl">
        <p className="mb-3 font-body text-sm uppercase tracking-[0.3em] text-red-brand">Inside Sanam</p>
        <h2 className="font-display text-4xl font-medium leading-tight text-ink sm:text-5xl">
          A room built from Riyadh's own textures.
        </h2>
        <p className="mt-4 font-body text-[17px] leading-relaxed text-ink/70">
          Oak trays, kilim rugs, and a wall of camels — the same shapes you'll
          find at any dallah table, arranged for a slower afternoon.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {IMAGES.map((image) => (
          <div
            key={image.src}
            className={`group relative aspect-[4/3] overflow-hidden rounded-sm ${image.span ?? ''}`}
          >
            <img
              src={image.src}
              alt={image.alt}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>
        ))}
      </div>
    </section>
  )
}
