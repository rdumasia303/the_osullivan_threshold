import { motion } from 'framer-motion'

export function Hero() {
  const titleWords = ['The', 'O’Sullivan', 'Threshold']
  return (
    <section className="hero" id="hero">
      <img
        src="./ronnie.png"
        alt=""
        className="hero__bg-image"
        aria-hidden="true"
      />
      <div className="hero__content">
        <div className="hero__title">
          {titleWords.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              {word}
            </motion.span>
          ))}
        </div>
        <motion.hr
          className="gold-rule"
          style={{ margin: '1.5rem auto' }}
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 1.2, duration: 0.8, ease: 'easeOut' }}
        />
        <motion.p
          className="hero__subtitle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          Intelligence, Judgment, and Why the Billion-Dollar Alignment Industry Is Terrified of a Thermostat
        </motion.p>
        <motion.p
          className="hero__author"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 1 }}
        >
          Ray Dumasia
        </motion.p>
        <motion.p
          className="hero__date"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 1 }}
        >
          February 2026
        </motion.p>
        <motion.p
          className="hero__dedication"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.8, duration: 1 }}
        >
          <em>For my dad and mum, who taught me the truth is better than the polite lie</em>
        </motion.p>
      </div>
      <motion.div
        className="hero__scroll-cue"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.5, duration: 1 }}
      >
        {'↓'}
      </motion.div>
    </section>
  )
}
