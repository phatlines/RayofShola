// shortcut: placeholder script wordmark; swap this one component when the new logo arrives.
import { SparkIcon } from './Icons'
import { site } from '../content/site'

export default function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-start gap-1 font-script leading-none ${className}`}>
      {site.name}
      <SparkIcon width="0.32em" height="0.32em" className="mt-[0.12em] text-lace" />
    </span>
  )
}
