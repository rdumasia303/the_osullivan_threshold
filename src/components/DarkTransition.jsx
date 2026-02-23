import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

export default function DarkTransition() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  })

  const background = useTransform(
    scrollYProgress,
    [0, 0.3, 0.7, 1],
    ['#faf8f2', '#d8d0c0', '#2d3a52', '#1a2840']
  )

  const color = useTransform(
    scrollYProgress,
    [0, 0.4, 0.6, 1],
    ['#1a1a1a', '#555', '#c8b898', '#f0e8d8']
  )

  const opacity = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [0.3, 0.8, 0]
  )

  return (
    <motion.div
      ref={ref}
      style={{ background, color }}
      className="dark-transition"
    >
      <div className="dark-transition__inner">
        <motion.p
          className="dark-transition__text"
          style={{ opacity }}
        >
          We do not shy away from this.
        </motion.p>
      </div>
    </motion.div>
  )
}
