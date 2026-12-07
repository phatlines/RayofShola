import { Fragment, useId } from 'react'
import { GLINT_REST as REST } from '../motion/eyes'

// The wordmark's "o": a disc with an off-centre hole (the glint). Same geometry as the logo (256 box).
const C = 128

/** The mark as SVG content, for use inside another SVG (the logo). `eye` lets it watch the cursor (motion/eyes.ts). */
export function GlintShape({ eye }: { eye?: boolean }) {
  const id = `glint${useId().replace(/[^\w-]/g, '')}`
  return (
    <g data-eye={eye ? '' : undefined}>
      <mask id={id}>
        <circle cx={C} cy={C} r={100} fill="#fff" />
        <circle data-pupil cx={C} cy={C} r={50} fill="#000" style={{ transform: REST }} />
      </mask>
      <circle cx={C} cy={C} r={100} fill="currentColor" mask={`url(#${id})`} />
    </g>
  )
}

export default function Glint({ eye, className = '' }: { eye?: boolean; className?: string }) {
  return (
    <svg viewBox="28 28 200 200" className={`glint ${className}`} aria-hidden>
      <GlintShape eye={eye} />
    </svg>
  )
}

/** Display text with every full stop drawn as the glint. */
export function Stops({ text }: { text: string }) {
  const parts = text.split(/\.(?=\s|$)/)
  return (
    <>
      {parts.map((p, i) => (
        <Fragment key={i}>
          {p}
          {i < parts.length - 1 && <Glint className="stop" />}
        </Fragment>
      ))}
    </>
  )
}
