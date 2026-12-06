// Gele-fold edge: a section's top edge pleats up into the section above, like a tied head-wrap.
// Front layer = text colour; the under-fold behind it is the same colour darkened. Flat tones only.
export default function Fold({
  className = '',
  flip = false,
}: {
  className?: string
  flip?: boolean
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 90"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-x-0 bottom-[calc(100%-1px)] block h-10 w-full fill-current md:h-20 ${flip ? '-scale-x-100' : ''} ${className}`}
    >
      <path
        className="fill-[color-mix(in_oklab,currentColor_72%,var(--cw-ink))]"
        d="M0 90V44Q120 32 250 8Q330 38 470 42Q610 40 730 2Q810 34 950 38Q1080 40 1200 6Q1280 34 1390 34Q1420 33 1440 28V90Z"
      />
      <path d="M0 90V60Q100 44 210 26Q270 52 400 58Q540 56 660 20Q730 50 880 56Q1020 58 1130 24Q1200 52 1310 54Q1390 53 1440 42V90Z" />
    </svg>
  )
}
