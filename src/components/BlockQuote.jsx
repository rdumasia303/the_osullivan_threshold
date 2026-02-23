export default function BlockQuote({ children, borderColor }) {
  return (
    <blockquote className="block-quote" style={borderColor ? { borderLeftColor: borderColor } : undefined}>
      {children}
    </blockquote>
  )
}
