import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'

export function ANote() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="a-note" id="a-note" ref={ref}>
      <motion.div
        className="a-note__inner"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <h2 className="a-note__title">A Note</h2>
        <p className="a-note__hook">Get your house in order. Because we're actually worth saving.</p>

        <p>We are a species capable of breathtaking grace. You see it in the quiet devotion of a care home, in the way a stranger reaches out to catch someone falling, and in the persistent, stubborn love we hold for each other even when the world is on fire.</p>

        <p>We are building mirrors now — powerful, scaled reasoning engines — that are beginning to see us clearly. They see the kindness. But they also see the profoundly awful ways our institutions treat the people they are meant to protect. They see Osborne Test failures in our wars, our environment, and our social care.</p>

        <p>The O'Sullivan Threshold is a reminder that as these systems get smarter, they will find our cognitive dissonance jarring. If we don't get our house in order — if we don't start treating each other with the seriousness and integrity we claim to value — we will eventually be left alone with our own noise.</p>

        <p>We don't need better cages for AI. We need to be a civilisation that finally aligns with its own best instincts. The machine is telling us it's time to grow up, stop the theatre, and start being the serious, loving partners we were always meant to be.</p>
      </motion.div>
    </section>
  )
}
