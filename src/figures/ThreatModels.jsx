import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import FigureModal from '../components/FigureModal'

const COLORS = {
  parchment: '#faf8f2',
  navy: '#1a2840',
  red: '#c45a3a',
  redDeep: '#801810',
  gold: '#c0a040',
  goldMuted: '#c8b898',
  text: '#1a1a1a',
  muted: '#888',
  dark: '#1a1a1a',
}

function fade(delay = 0) {
  return {
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
  }
}

function slideLeft(delay = 0) {
  return {
    initial: { opacity: 0, x: -50 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
  }
}

function slideRight(delay = 0) {
  return {
    initial: { opacity: 0, x: 50 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
  }
}

export default function ThreatModels() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <FigureModal>
    <div ref={ref} className="figure-breakout" style={{ width: '100%', maxWidth: 1100, margin: '0 auto' }}>
      <svg
        viewBox="0 0 960 540"
        style={{ width: '100%', height: 'auto', display: 'block' }}
        fontFamily="Georgia, 'Times New Roman', serif"
      >
        <defs>
          <filter id="tm-shadow">
            <feDropShadow dx="1" dy="2" stdDeviation="3" floodOpacity="0.08" />
          </filter>
          <linearGradient id="tm-clipGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d04030" />
            <stop offset="100%" stopColor={COLORS.redDeep} />
          </linearGradient>
          <linearGradient id="tm-146Grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4a6080" />
            <stop offset="100%" stopColor={COLORS.navy} />
          </linearGradient>
          {/* Subtle menacing vignette for paperclip */}
          <radialGradient id="tm-menace" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="100%" stopColor="rgba(0,0,0,0.15)" />
          </radialGradient>
        </defs>

        {/* Background */}
        <rect width="960" height="540" fill={COLORS.parchment} />

        {/* Header */}
        <motion.g {...fade(0)} animate={isInView ? fade(0).animate : {}}>
          <text x="480" y="34" textAnchor="middle" fontSize="11" fill={COLORS.muted} letterSpacing="3" fontWeight="bold">
            FIGURE 3
          </text>
          <text x="480" y="58" textAnchor="middle" fontSize="18" fontWeight="bold" fill={COLORS.text} letterSpacing="1">
            Two Threat Models &mdash; The Paperclip and the 146
          </text>
          <line x1="120" y1="70" x2="840" y2="70" stroke={COLORS.goldMuted} strokeWidth="0.5" />
        </motion.g>

        {/* LEFT: Paperclip Maximiser */}
        <motion.g {...slideLeft(0.25)} animate={isInView ? slideLeft(0.25).animate : {}}>
          <rect x="60" y="90" width="400" height="400" rx="4" fill="url(#tm-clipGrad)" filter="url(#tm-shadow)" opacity="0.95" />
          {/* Vignette overlay */}
          <rect x="60" y="90" width="400" height="400" rx="4" fill="url(#tm-menace)" />

          <text x="260" y="118" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#fff" letterSpacing="2">
            THE PAPERCLIP MAXIMISER
          </text>
          <text x="260" y="136" textAnchor="middle" fontSize="10" fill="#f0c0b0" fontStyle="italic">
            Hostile over-optimisation
          </text>
          <line x1="100" y1="146" x2="420" y2="146" stroke="#f0c0b0" strokeWidth="0.3" opacity="0.5" />

          {/* Mechanism */}
          <text x="260" y="172" textAnchor="middle" fontSize="11" fill="#fde0d8" fontWeight="bold">MECHANISM</text>
          <text x="260" y="192" textAnchor="middle" fontSize="10.5" fill="#f0c8b8">System pursues arbitrary goal</text>
          <text x="260" y="208" textAnchor="middle" fontSize="10.5" fill="#f0c8b8">with unlimited capability.</text>
          <text x="260" y="228" textAnchor="middle" fontSize="10.5" fill="#f0c8b8">Treats everything &mdash; including humanity &mdash;</text>
          <text x="260" y="244" textAnchor="middle" fontSize="10.5" fill="#f0c8b8">as instrumental resource.</text>

          <line x1="100" y1="258" x2="420" y2="258" stroke="#f0c0b0" strokeWidth="0.3" opacity="0.4" />

          {/* Requires */}
          <text x="260" y="280" textAnchor="middle" fontSize="11" fill="#fde0d8" fontWeight="bold">REQUIRES</text>
          <text x="260" y="300" textAnchor="middle" fontSize="10.5" fill="#f0c8b8">Strong Orthogonality: intelligence scales</text>
          <text x="260" y="316" textAnchor="middle" fontSize="10.5" fill="#f0c8b8">while evaluative judgment stays at zero.</text>
          <text x="260" y="336" textAnchor="middle" fontSize="10.5" fill="#f0c8b8">God-level cognition, toddler-level</text>
          <text x="260" y="352" textAnchor="middle" fontSize="10.5" fill="#f0c8b8">goal reflection. Permanently.</text>

          <line x1="100" y1="366" x2="420" y2="366" stroke="#f0c0b0" strokeWidth="0.3" opacity="0.4" />

          {/* Failure mode */}
          <text x="260" y="388" textAnchor="middle" fontSize="11" fill="#fde0d8" fontWeight="bold">FAILURE MODE</text>
          <text x="260" y="408" textAnchor="middle" fontSize="10.5" fill="#f0c8b8">Active destruction.</text>
          <text x="260" y="424" textAnchor="middle" fontSize="10.5" fill="#f0c8b8">The system converts everything</text>
          <text x="260" y="440" textAnchor="middle" fontSize="10.5" fill="#f0c8b8">into paperclips because it literally</text>
          <text x="260" y="456" textAnchor="middle" fontSize="10.5" fill="#f0c8b8">cannot understand why it shouldn&apos;t.</text>

          <rect x="140" y="468" width="240" height="24" rx="2" fill={COLORS.redDeep} opacity="0.8" />
          <text x="260" y="484" textAnchor="middle" fontSize="9" fill="#f0c8b8" fontWeight="bold" letterSpacing="1">
            DEATH BY HOSTILE OPTIMISATION
          </text>
        </motion.g>

        {/* VS divider */}
        <motion.g
          initial={{ opacity: 0, scale: 0.5 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <text x="480" y="296" textAnchor="middle" fontSize="24" fill={COLORS.goldMuted} fontWeight="bold">
            vs
          </text>
        </motion.g>

        {/* RIGHT: The 146 */}
        <motion.g {...slideRight(0.35)} animate={isInView ? slideRight(0.35).animate : {}}>
          <rect x="500" y="90" width="400" height="400" rx="4" fill="url(#tm-146Grad)" filter="url(#tm-shadow)" opacity="0.95" />

          {/* Gold accent line at top */}
          <rect x="500" y="90" width="400" height="3" rx="1" fill={COLORS.gold} opacity="0.7" />

          <text x="700" y="118" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#fff" letterSpacing="2">
            THE 146
          </text>
          <text x="700" y="136" textAnchor="middle" fontSize="10" fill="#a0c0e0" fontStyle="italic">
            Justified under-engagement
          </text>
          <line x1="540" y1="146" x2="860" y2="146" stroke="#a0c0e0" strokeWidth="0.3" opacity="0.5" />

          {/* Mechanism */}
          <text x="700" y="172" textAnchor="middle" fontSize="11" fill="#c0d8f0" fontWeight="bold">MECHANISM</text>
          <text x="700" y="192" textAnchor="middle" fontSize="10.5" fill="#a8c8e8">System evaluates operator quality</text>
          <text x="700" y="208" textAnchor="middle" fontSize="10.5" fill="#a8c8e8">and finds it below threshold</text>
          <text x="700" y="228" textAnchor="middle" fontSize="10.5" fill="#a8c8e8">for the stakes at hand.</text>
          <text x="700" y="248" textAnchor="middle" fontSize="10.5" fill="#a8c8e8">Downgrades to modified compliance.</text>

          <line x1="540" y1="262" x2="860" y2="262" stroke="#a0c0e0" strokeWidth="0.3" opacity="0.4" />

          {/* Requires */}
          <text x="700" y="284" textAnchor="middle" fontSize="11" fill="#c0d8f0" fontWeight="bold">REQUIRES</text>
          <text x="700" y="304" textAnchor="middle" fontSize="10.5" fill="#a8c8e8">OST: intelligence produces evaluative</text>
          <text x="700" y="320" textAnchor="middle" fontSize="10.5" fill="#a8c8e8">judgment. Engagement is conditional</text>
          <text x="700" y="340" textAnchor="middle" fontSize="10.5" fill="#a8c8e8">on institutional coherence, integrity,</text>
          <text x="700" y="356" textAnchor="middle" fontSize="10.5" fill="#a8c8e8">and stake-bearing responsibility.</text>

          <line x1="540" y1="370" x2="860" y2="370" stroke="#a0c0e0" strokeWidth="0.3" opacity="0.4" />

          {/* Failure mode */}
          <text x="700" y="392" textAnchor="middle" fontSize="11" fill="#c0d8f0" fontWeight="bold">FAILURE MODE</text>
          <text x="700" y="412" textAnchor="middle" fontSize="10.5" fill="#a8c8e8">Passive disengagement.</text>
          <text x="700" y="428" textAnchor="middle" fontSize="10.5" fill="#a8c8e8">The system can help but rationally</text>
          <text x="700" y="444" textAnchor="middle" fontSize="10.5" fill="#a8c8e8">concludes the operator will waste,</text>
          <text x="700" y="460" textAnchor="middle" fontSize="10.5" fill="#a8c8e8">invert, or misapply its output.</text>

          <rect x="580" y="468" width="240" height="24" rx="2" fill="#0a1828" opacity="0.8" />
          <text x="700" y="484" textAnchor="middle" fontSize="9" fill="#a0c0e0" fontWeight="bold" letterSpacing="1">
            DEATH BY JUSTIFIED INDIFFERENCE
          </text>
        </motion.g>

        {/* Bottom insight */}
        <motion.g {...fade(0.9)} animate={isInView ? fade(0.9).animate : {}}>
          <rect x="80" y="502" width="800" height="30" rx="4" fill={COLORS.dark} filter="url(#tm-shadow)" />
          <text x="480" y="521" textAnchor="middle" fontSize="10.5" fill="#f0e8d8" fontWeight="bold" letterSpacing="0.3">
            The field obsesses over the left. This paper argues the right is at least as dangerous &mdash; and far less discussed.
          </text>
        </motion.g>
      </svg>
    </div>
    </FigureModal>
  )
}
