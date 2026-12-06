// Gele-fold edge: a section's top edge folds up into the section above. Colour = text colour.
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
      <path d="M0 90V62C170 20 330 8 520 40c140 24 230 46 380 22C1060 36 1230-6 1440 26v64z" />
    </svg>
  )
}
