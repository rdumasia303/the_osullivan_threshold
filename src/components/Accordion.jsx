import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <div className="accordion">
      {items.map((item, i) => (
        <div key={i} className="accordion__item">
          <button
            className={`accordion__header ${openIndex === i ? 'accordion__header--open' : ''}`}
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
          >
            <span>{item.title}</span>
            <span className="accordion__icon">{openIndex === i ? '−' : '+'}</span>
          </button>
          <AnimatePresence>
            {openIndex === i && (
              <motion.div
                className="accordion__body"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
              >
                <div className="accordion__content">
                  {item.content}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  )
}
