import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import FigureModal from '../components/FigureModal'

const COLORS = {
  parchment: '#faf8f2',
  navy: '#1a2840',
  red: '#c45a3a',
  redDark: '#8b4533',
  green: '#4a8e3a',
  greenDark: '#5c6e4e',
  gold: '#c8b898',
  text: '#1a1a1a',
  muted: '#888',
  secondary: '#555',
  dark: '#1a1a1a',
}

function anim(delay = 0) {
  return {
    initial: { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
  }
}

function slideLeft(delay = 0) {
  return {
    initial: { opacity: 0, x: -40 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
  }
}

function slideRight(delay = 0) {
  return {
    initial: { opacity: 0, x: 40 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
  }
}

export default function MotteBailey() {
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
          <filter id="mb-shadow">
            <feDropShadow dx="1" dy="2" stdDeviation="3" floodOpacity="0.08" />
          </filter>
          <linearGradient id="mb-baileyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c4785a" />
            <stop offset="100%" stopColor={COLORS.redDark} />
          </linearGradient>
          <linearGradient id="mb-motteGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8a9a7a" />
            <stop offset="100%" stopColor={COLORS.greenDark} />
          </linearGradient>
        </defs>

        {/* Background */}
        <rect width="960" height="540" fill={COLORS.parchment} />

        {/* Header */}
        <motion.g {...anim(0)} animate={isInView ? anim(0).animate : {}}>
          <text x="480" y="34" textAnchor="middle" fontSize="11" fill={COLORS.muted} letterSpacing="3" fontWeight="bold">
            FIGURE 1
          </text>
          <text x="480" y="58" textAnchor="middle" fontSize="18" fontWeight="bold" fill={COLORS.text} letterSpacing="1">
            The Motte-and-Bailey of the Orthogonality Thesis
          </text>
          <line x1="120" y1="70" x2="840" y2="70" stroke={COLORS.gold} strokeWidth="0.5" />
        </motion.g>

        {/* BAILEY (left) */}
        <motion.g {...slideLeft(0.2)} animate={isInView ? slideLeft(0.2).animate : {}}>
          {/* Battlements */}
          {[100, 152, 204, 256, 308, 360, 406].map((bx) => (
            <rect key={bx} x={bx} y={176} width={34} height={20} rx={1} fill={COLORS.redDark} />
          ))}
          {/* Main wall */}
          <rect x="100" y="190" width="340" height="240" rx="3" fill="url(#mb-baileyGrad)" filter="url(#mb-shadow)" opacity="0.92" />
          <text x="270" y="166" textAnchor="middle" fontSize="8.5" fill={COLORS.redDark} fontWeight="bold" letterSpacing="2">
            EXPOSED &middot; INDEFENSIBLE &middot; PRODUCTIVE
          </text>
          <text x="270" y="220" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#fff" letterSpacing="1.5">
            THE BAILEY
          </text>
          <text x="270" y="242" textAnchor="middle" fontSize="10.5" fill="#f0d0b8" fontStyle="italic">
            The claim that does all the policy work
          </text>
          <line x1="140" y1="254" x2="400" y2="254" stroke="#f0d0b8" strokeWidth="0.3" opacity="0.5" />
          <text x="270" y="278" textAnchor="middle" fontSize="12" fill="#fae8d8" fontStyle="italic">
            &ldquo;As cognitive capability scales,
          </text>
          <text x="270" y="296" textAnchor="middle" fontSize="12" fill="#fae8d8" fontStyle="italic">
            evaluative judgment remains at zero.
          </text>
          <text x="270" y="314" textAnchor="middle" fontSize="12" fill="#fae8d8" fontStyle="italic">
            God-tier cognition, toddler-tier
          </text>
          <text x="270" y="332" textAnchor="middle" fontSize="12" fill="#fae8d8" fontStyle="italic">
            goal reflection. Forever.&rdquo;
          </text>
          <text x="270" y="365" textAnchor="middle" fontSize="10" fill="#e8c8a8" fontWeight="bold" letterSpacing="0.8">
            STRONG ORTHOGONALITY
          </text>
          <text x="270" y="382" textAnchor="middle" fontSize="9.5" fill="#d8b898">
            Never established. Never defended.
          </text>
          <text x="270" y="396" textAnchor="middle" fontSize="9.5" fill="#d8b898">
            Powers the paperclip maximiser, funds the
          </text>
          <text x="270" y="410" textAnchor="middle" fontSize="9.5" fill="#d8b898">
            safety institutes, terrifies the politicians.
          </text>
        </motion.g>

        {/* MOTTE (right) */}
        <motion.g {...slideRight(0.4)} animate={isInView ? slideRight(0.4).animate : {}}>
          {/* Tower */}
          <rect x="630" y="186" width="80" height="64" rx="2" fill={COLORS.greenDark} filter="url(#mb-shadow)" />
          {/* Crenellations */}
          {[630, 656, 682].map((bx) => (
            <rect key={bx} x={bx} y={174} width={16} height={18} fill="#4a5e3e" />
          ))}
          {/* Base */}
          <rect x="560" y="250" width="220" height="180" rx="3" fill="url(#mb-motteGrad)" filter="url(#mb-shadow)" />
          <text x="670" y="166" textAnchor="middle" fontSize="8.5" fill="#4a5e3e" fontWeight="bold" letterSpacing="2">
            FORTIFIED &middot; TRIVIAL &middot; USELESS
          </text>
          <text x="670" y="280" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#fff" letterSpacing="1.5">
            THE MOTTE
          </text>
          <text x="670" y="300" textAnchor="middle" fontSize="10.5" fill="#c8e0b8" fontStyle="italic">
            The retreat when challenged
          </text>
          <line x1="590" y1="310" x2="750" y2="310" stroke="#c8e0b8" strokeWidth="0.3" opacity="0.5" />
          <text x="670" y="334" textAnchor="middle" fontSize="12" fill="#e0f0d0" fontStyle="italic">
            &ldquo;It&apos;s logically possible to
          </text>
          <text x="670" y="352" textAnchor="middle" fontSize="12" fill="#e0f0d0" fontStyle="italic">
            pair any intelligence
          </text>
          <text x="670" y="370" textAnchor="middle" fontSize="12" fill="#e0f0d0" fontStyle="italic">
            with any goal.&rdquo;
          </text>
          <text x="670" y="400" textAnchor="middle" fontSize="10" fill="#b0d098" fontWeight="bold" letterSpacing="0.8">
            WEAK ORTHOGONALITY
          </text>
          <text x="670" y="416" textAnchor="middle" fontSize="9.5" fill="#a0c888">
            Trivially true. Trivially useless.
          </text>
        </motion.g>

        {/* Arrows between Motte and Bailey */}
        <motion.g
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          {/* Retreat arrow (Bailey -> Motte) */}
          <motion.path
            d="M440,295 C490,275 520,270 560,290"
            fill="none"
            stroke={COLORS.muted}
            strokeWidth="1.8"
            strokeDasharray="6,4"
            initial={{ pathLength: 0 }}
            animate={isInView ? { pathLength: 1 } : {}}
            transition={{ duration: 1.2, delay: 0.8, ease: 'easeInOut' }}
          />
          <motion.polygon
            points="557,286 566,291 559,298"
            fill={COLORS.muted}
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.3, delay: 1.9 }}
          />
          <text x="500" y="266" textAnchor="middle" fontSize="9.5" fill={COLORS.muted} fontStyle="italic">
            retreat when
          </text>
          <text x="500" y="279" textAnchor="middle" fontSize="9.5" fill={COLORS.muted} fontStyle="italic">
            challenged
          </text>

          {/* Return arrow (Motte -> Bailey) */}
          <motion.path
            d="M560,350 C520,370 490,372 440,352"
            fill="none"
            stroke={COLORS.muted}
            strokeWidth="1.8"
            strokeDasharray="6,4"
            initial={{ pathLength: 0 }}
            animate={isInView ? { pathLength: 1 } : {}}
            transition={{ duration: 1.2, delay: 1.1, ease: 'easeInOut' }}
          />
          <motion.polygon
            points="443,348 433,352 441,360"
            fill={COLORS.muted}
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.3, delay: 2.2 }}
          />
          <text x="500" y="386" textAnchor="middle" fontSize="9.5" fill={COLORS.muted} fontStyle="italic">
            return when
          </text>
          <text x="500" y="399" textAnchor="middle" fontSize="9.5" fill={COLORS.muted} fontStyle="italic">
            critics leave
          </text>
        </motion.g>

        {/* Bottom insight bar */}
        <motion.g {...anim(1.0)} animate={isInView ? anim(1.0).animate : {}}>
          <rect x="80" y="460" width="800" height="56" rx="6" fill={COLORS.dark} filter="url(#mb-shadow)" />
          <text x="480" y="482" textAnchor="middle" fontSize="11.5" fill="#f0e8d8" fontWeight="bold" letterSpacing="0.5">
            THE HIDDEN EQUIVOCATION
          </text>
          <text x="480" y="502" textAnchor="middle" fontSize="10.5" fill="#b8a888">
            Premise A needs intelligence to be broad enough to end civilisation. Premise B needs it narrow enough to never self-reflect.
          </text>
        </motion.g>
      </svg>
    </div>
    </FigureModal>
  )
}
