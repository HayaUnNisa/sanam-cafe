import { useEffect, useState } from 'react'

const LINKS = [
  { href: '#ritual', label: 'The Ritual' },
  { href: '#story', label: 'Story' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#visit', label: 'Visit' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled ? 'bg-sand-light/90 shadow-[0_1px_0_0_rgba(35,26,21,0.08)] backdrop-blur' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-10">
        <a href="#top" className="flex items-baseline gap-2">
          <span
            className={`font-arabic text-2xl leading-none transition-colors ${
              scrolled ? 'text-red-brand' : 'text-sand-light'
            }`}
          >
            سنام
          </span>
          <span
            className={`font-display text-sm uppercase tracking-[0.3em] transition-colors ${
              scrolled ? 'text-ink' : 'text-sand-light'
            }`}
          >
            Sanam
          </span>
        </a>

        <ul className="hidden items-center gap-9 sm:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`font-body text-sm font-medium tracking-wide transition-colors hover:text-red-bright ${
                  scrolled ? 'text-ink' : 'text-sand-light'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#visit"
              className="rounded-full bg-red-brand px-5 py-2 font-body text-sm font-semibold text-sand-light transition-colors hover:bg-red-bright"
            >
              Find Us
            </a>
          </li>
        </ul>

        <button
          className={`sm:hidden ${scrolled ? 'text-ink' : 'text-sand-light'}`}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="1.6">
            {open ? (
              <path d="M6 6l14 14M20 6L6 20" strokeLinecap="round" />
            ) : (
              <path d="M4 8h18M4 13h18M4 18h18" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </nav>

      {open ? (
        <div className="border-t border-ink/10 bg-sand-light sm:hidden">
          <ul className="flex flex-col px-6 py-4">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 font-body text-base text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#visit"
                onClick={() => setOpen(false)}
                className="mt-2 block rounded-full bg-red-brand px-5 py-3 text-center font-body text-sm font-semibold text-sand-light"
              >
                Find Us
              </a>
            </li>
          </ul>
        </div>
      ) : null}
    </header>
  )
}
