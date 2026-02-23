import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export default function PullQuote({ children, color }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.blockquote
      ref={ref}
      className="pull-quote"
      style={color ? { color } : undefined}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {children}
    </motion.blockquote>
  )
}
