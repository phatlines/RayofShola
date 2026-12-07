// shortcut: placeholder mark + wordmark; swap this one component when the new logo arrives.
import { site } from '../content/site'

export default function Logo({ sub, className = '' }: { sub?: string; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <span aria-hidden className="frame t1 size-10 shrink-0 rounded-[3px]" />
      <span className="grid gap-1.5">
        <span className="font-display text-[17px] leading-none font-bold tracking-[-0.01em]">
          {site.name}
        </span>
        {sub && <span className="label opacity-70">{sub}</span>}
      </span>
    </span>
  )
}
