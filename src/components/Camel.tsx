type CamelProps = {
  className?: string
}

/**
 * A single camel silhouette, drawn in the spirit of the caravan artwork
 * on Sanam's wall. Kept simple so a whole line of them reads as a caravan,
 * not nine separate illustrations.
 */
export default function Camel({ className }: CamelProps) {
  return (
    <svg viewBox="0 0 100 60" fill="currentColor" className={className} aria-hidden="true">
      <path d="M4 52c0-3 2-5 5-5h2l1-6c-3-1-5-4-5-7 0-4 3-7 7-7 2 0 4 1 5 3 2-4 6-7 11-7 3 0 6 1 8 3 1-6 6-11 13-11 6 0 11 4 12 10 4 1 7 5 7 9 0 1 0 2-1 3l3 2c2 1 3 3 3 5v8h-4v-6l-3-2c-1 3-4 5-7 5-2 0-4-1-6-2l-2 5h3c3 0 5 2 5 5v2H4v-2c0-1 0-2 1-3 0-1 1-2 2-2h1l1-3c-2 0-4-1-5-2-1 1-2 1-4 1H4v-3z" />
    </svg>
  )
}
