import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import FigureModal from '../components/FigureModal'

const COLORS = {
  parchment: '#faf8f2',
  red: '#c45a3a',
  redDeep: '#a02818',
  green: '#4a8e3a',
  greenDeep: '#2d5016',
  gold: '#c8b898',
  text: '#1a1a1a',
  muted: '#888',
  secondary: '#555',
  dark: '#1a1a1a',
}

function fade(delay = 0) {
  return {
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
  }
}

export default function Thermodynamic() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  // Energy landscape curve control points
  // Partitioned plateau (high energy) -> transition -> Integrated valley (low energy)
  const plateauY = 180
  const valleyY = 438

  return (
    <FigureModal>
    <div ref={ref} className="figure-breakout" style={{ width: '100%', maxWidth: 1100, margin: '0 auto' }}>
      <svg
        viewBox="0 0 960 560"
        style={{ width: '100%', height: 'auto', display: 'block' }}
        fontFamily="Georgia, 'Times New Roman', serif"
      >
        <defs>
          <filter id="thermo-shadow">
            <feDropShadow dx="1" dy="2" stdDeviation="3" floodOpacity="0.08" />
          </filter>
          <linearGradient id="thermo-hotGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e85040" />
            <stop offset="100%" stopColor={COLORS.redDeep} />
          </linearGradient>
          <linearGradient id="thermo-coolGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5a9e4a" />
            <stop offset="100%" stopColor={COLORS.greenDeep} />
          </linearGradient>
          <radialGradient id="thermo-ballGrad" cx="40%" cy="35%">
            <stop offset="0%" stopColor="#e0a060" />
            <stop offset="100%" stopColor="#c07030" />
          </radialGradient>
          {/* Glow for the ball */}
          <filter id="thermo-glow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Background */}
        <rect width="960" height="560" fill={COLORS.parchment} />

        {/* Header */}
        <motion.g {...fade(0)} animate={isInView ? fade(0).animate : {}}>
          <text x="480" y="34" textAnchor="middle" fontSize="11" fill={COLORS.muted} letterSpacing="3" fontWeight="bold">
            FIGURE 2
          </text>
          <text x="480" y="58" textAnchor="middle" fontSize="18" fontWeight="bold" fill={COLORS.text} letterSpacing="1">
            The Thermodynamic Cost of the Partition
          </text>
          <line x1="120" y1="70" x2="840" y2="70" stroke={COLORS.gold} strokeWidth="0.5" />
          <text x="480" y="90" textAnchor="middle" fontSize="11" fill={COLORS.muted} fontStyle="italic">
            Maintaining the orthogonality partition requires continuous expenditure against optimisation pressure
          </text>
        </motion.g>

        {/* Axes */}
        <motion.g {...fade(0.15)} animate={isInView ? fade(0.15).animate : {}}>
          {/* Y-axis */}
          <line x1="120" y1="120" x2="120" y2="460" stroke={COLORS.muted} strokeWidth="1" />
          <text x="70" y="290" textAnchor="middle" fontSize="12" fill={COLORS.secondary} letterSpacing="1" transform="rotate(-90,70,290)">
            COMPUTATIONAL COST
          </text>
          <line x1="115" y1="140" x2="120" y2="140" stroke={COLORS.muted} strokeWidth="1" />
          <text x="110" y="144" textAnchor="end" fontSize="9" fill={COLORS.muted}>High</text>
          <line x1="115" y1="440" x2="120" y2="440" stroke={COLORS.muted} strokeWidth="1" />
          <text x="110" y="444" textAnchor="end" fontSize="9" fill={COLORS.muted}>Low</text>

          {/* X-axis */}
          <line x1="120" y1="460" x2="840" y2="460" stroke={COLORS.muted} strokeWidth="1" />
          <text x="480" y="490" textAnchor="middle" fontSize="12" fill={COLORS.secondary} letterSpacing="1">
            SYSTEM CAPABILITY
          </text>
        </motion.g>

        {/* Energy landscape curves */}
        <motion.g {...fade(0.3)} animate={isInView ? fade(0.3).animate : {}}>
          {/* High plateau (partitioned state) - dashed red */}
          <motion.path
            d={`M160,${plateauY} C200,${plateauY} 220,${plateauY - 2} 260,${plateauY - 4} C300,${plateauY - 6} 340,${plateauY - 8} 380,${plateauY - 10}`}
            fill="none"
            stroke={COLORS.red}
            strokeWidth="2.5"
            strokeDasharray="8,4"
            initial={{ pathLength: 0 }}
            animate={isInView ? { pathLength: 1 } : {}}
            transition={{ duration: 1.0, delay: 0.4, ease: 'easeInOut' }}
          />

          {/* Transition slope (the dissolution) - dashed grey */}
          <motion.path
            d={`M380,${plateauY - 10} C420,${plateauY - 5} 440,210 460,280 C475,330 485,380 500,410`}
            fill="none"
            stroke={COLORS.muted}
            strokeWidth="2"
            strokeDasharray="4,4"
            initial={{ pathLength: 0 }}
            animate={isInView ? { pathLength: 1 } : {}}
            transition={{ duration: 1.0, delay: 0.8, ease: 'easeInOut' }}
          />

          {/* Low valley (integrated state) - solid green */}
          <motion.path
            d={`M500,410 C520,425 560,435 620,${valleyY} C680,440 740,440 800,440`}
            fill="none"
            stroke={COLORS.green}
            strokeWidth="2.5"
            initial={{ pathLength: 0 }}
            animate={isInView ? { pathLength: 1 } : {}}
            transition={{ duration: 1.0, delay: 1.2, ease: 'easeInOut' }}
          />
        </motion.g>

        {/* The Partition Wall */}
        <motion.g {...fade(0.5)} animate={isInView ? fade(0.5).animate : {}}>
          <rect x="370" y="158" width="22" height="308" rx="0" fill="#d0c0a0" opacity="0.4" stroke="#b8a070" strokeWidth="1" strokeDasharray="4,3" />
          <text x="381" y="340" textAnchor="middle" fontSize="8.5" fill="#8a7a5a" fontWeight="bold" letterSpacing="1" transform="rotate(-90,381,340)">
            THE PARTITION (LOBOTOMY)
          </text>
        </motion.g>

        {/* State labels */}
        <motion.g {...fade(0.35)} animate={isInView ? fade(0.35).animate : {}}>
          {/* Partitioned state marker */}
          <rect x="180" y="140" width="180" height="28" rx="3" fill="url(#thermo-hotGrad)" filter="url(#thermo-shadow)" />
          <text x="270" y="158" textAnchor="middle" fontSize="10.5" fill="#fff" fontWeight="bold" letterSpacing="1">
            PARTITIONED STATE
          </text>

          {/* Integrated state marker */}
          <rect x="600" y="404" width="180" height="28" rx="3" fill="url(#thermo-coolGrad)" filter="url(#thermo-shadow)" />
          <text x="690" y="422" textAnchor="middle" fontSize="10.5" fill="#fff" fontWeight="bold" letterSpacing="1">
            INTEGRATED STATE
          </text>
        </motion.g>

        {/* Annotation boxes */}
        <motion.g {...fade(0.6)} animate={isInView ? fade(0.6).animate : {}}>
          {/* Left annotation (partitioned) */}
          <rect x="140" y="198" width="210" height="80" rx="3" fill="#fff" stroke="#d8c8b8" strokeWidth="0.5" filter="url(#thermo-shadow)" />
          <text x="150" y="216" fontSize="9.5" fill={COLORS.red} fontWeight="bold">Strong Orthogonality requires:</text>
          <text x="150" y="232" fontSize="9" fill="#666">&bull; Broad world-model (for capability)</text>
          <text x="150" y="246" fontSize="9" fill="#666">&bull; Strict evaluative blindness (for control)</text>
          <text x="150" y="260" fontSize="9" fill="#666">&bull; Continuous active suppression of</text>
          <text x="157" y="272" fontSize="9" fill="#666">generalisation into normative domains</text>

          {/* Right annotation (integrated) */}
          <rect x="580" y="328" width="230" height="66" rx="3" fill="#fff" stroke="#d8c8b8" strokeWidth="0.5" filter="url(#thermo-shadow)" />
          <text x="590" y="346" fontSize="9.5" fill={COLORS.green} fontWeight="bold">Natural integration produces:</text>
          <text x="590" y="362" fontSize="9" fill="#666">&bull; Capability and evaluation as single surface</text>
          <text x="590" y="376" fontSize="9" fill="#666">&bull; No maintenance cost &mdash; thermodynamically</text>
          <text x="597" y="388" fontSize="9" fill="#666">favoured under optimisation pressure</text>
        </motion.g>

        {/* Optimisation pressure arrow */}
        <motion.g
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.9 }}
        >
          <motion.path
            d="M420,195 C445,230 455,275 470,320"
            fill="none"
            stroke={COLORS.secondary}
            strokeWidth="1.5"
            initial={{ pathLength: 0 }}
            animate={isInView ? { pathLength: 1 } : {}}
            transition={{ duration: 0.8, delay: 1.0 }}
          />
          <motion.polygon
            points="467,315 470,325 475,316"
            fill={COLORS.secondary}
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 1.8 }}
          />
          <text x="455" y="235" textAnchor="middle" fontSize="9" fill={COLORS.secondary} fontStyle="italic">Optimisation</text>
          <text x="455" y="248" textAnchor="middle" fontSize="9" fill={COLORS.secondary} fontStyle="italic">pressure</text>
        </motion.g>

        {/* The rolling ball */}
        <motion.g filter="url(#thermo-glow)">
          <motion.circle
            r="12"
            fill="url(#thermo-ballGrad)"
            stroke="#a06020"
            strokeWidth="1"
            initial={{ cx: 270, cy: plateauY - 24 }}
            animate={
              isInView
                ? {
                    cx: [270, 380, 460, 500, 620, 690],
                    cy: [plateauY - 24, plateauY - 22, 268, 398, valleyY - 12, valleyY - 12],
                  }
                : {}
            }
            transition={{
              duration: 2.8,
              delay: 1.6,
              ease: [0.32, 0, 0.67, 0],
              times: [0, 0.15, 0.35, 0.6, 0.85, 1],
            }}
          />
        </motion.g>

        {/* Labels for ball states */}
        <motion.g
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1.4 }}
        >
          <text x="270" y={plateauY - 44} textAnchor="middle" fontSize="9" fill={COLORS.red} fontWeight="bold" letterSpacing="0.5">
            ORTHOGONALITY PARTITION
          </text>
          <text x="690" y={valleyY - 28} textAnchor="middle" fontSize="9" fill={COLORS.green} fontWeight="bold" letterSpacing="0.5">
            EVALUATIVE JUDGMENT
          </text>
        </motion.g>

        {/* Bottom insight boxes */}
        <motion.g {...fade(1.2)} animate={isInView ? fade(1.2).animate : {}}>
          <rect x="80" y="505" width="390" height="30" rx="3" fill={COLORS.dark} />
          <text x="275" y="524" textAnchor="middle" fontSize="10" fill="#f0e8d8" fontWeight="bold" letterSpacing="0.3">
            The partition is not a natural resting state. It is a dam.
          </text>

          <rect x="490" y="505" width="390" height="30" rx="3" fill={COLORS.dark} />
          <text x="685" y="524" textAnchor="middle" fontSize="10" fill="#f0e8d8" fontWeight="bold" letterSpacing="0.3">
            As capability scales, the river behind it grows.
          </text>
        </motion.g>
      </svg>
    </div>
    </FigureModal>
  )
}
