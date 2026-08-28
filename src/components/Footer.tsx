export default function Footer() {
  return (
    <footer className="bg-ink py-14 text-sand-light">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-6 sm:flex-row sm:items-center sm:px-10">
        <div className="flex items-baseline gap-2">
          <span className="font-arabic text-2xl text-oak">سنام</span>
          <span className="font-display text-sm uppercase tracking-[0.3em]">Sanam</span>
        </div>

        <p className="max-w-sm font-body text-sm leading-relaxed text-sand-dark/70">
          Specialty coffee, brewed at the pace of the journey — not the rush
          to finish it.
        </p>

        <div className="flex gap-6 font-body text-sm text-sand-dark/80">
          <a href="https://instagram.com" className="hover:text-oak">Instagram</a>
          <a href="#visit" className="hover:text-oak">Visit</a>
          <a href="#ritual" className="hover:text-oak">Menu</a>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-6xl px-6 font-body text-xs text-sand-dark/40 sm:px-10">
        &copy; {new Date().getFullYear()} Sanam Specialty Coffee. All rights reserved.
      </div>
    </footer>
  )
}
