/** Letter roll: on hover of the parent link or button each character slides up and its twin follows. */
export default function Roll({ text }: { text: string }) {
  return (
    <span className="roll">
      {[...text].map((c, i) => (
        <span
          key={i}
          aria-hidden
          className="ch"
          data-c={c}
          style={{ '--i': i } as React.CSSProperties}
        >
          {c}
        </span>
      ))}
      <span className="sr-only">{text}</span>
    </span>
  )
}
