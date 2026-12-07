import { Fragment } from 'react'

/** "a · b · c" that wraps between items only: a range like "2–3 days" never splits, a "·" never starts a line. */
export default function Dots({ items }: { items: readonly string[] }) {
  return items.map((s, i) => (
    <Fragment key={s}>
      {i > 0 && ' '}
      <span className="whitespace-nowrap">
        {s}
        {i < items.length - 1 && ' ·'}
      </span>
    </Fragment>
  ))
}
