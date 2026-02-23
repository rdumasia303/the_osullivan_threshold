import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export default function Section({ id, className = '', children, dark = false, navy = false }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  let bg = ''
  if (dark) bg = 'section--dark'
  if (navy) bg = 'section--navy'

  return (
    <section id={id} ref={ref} className={`section ${bg} ${className}`}>
      <motion.div
        className="section__inner content-width"
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </section>
  )
}
