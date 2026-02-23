import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import FigureModal from '../components/FigureModal'

const COLORS = {
  parchment: '#faf8f2',
  navy: '#1a2840',
  red: '#c45a3a',
  redLight: 'rgba(196,90,58,0.12)',
  green: '#4a8e3a',
  greenLight: 'rgba(74,142,58,0.12)',
  gold: '#c0a040',
  goldMuted: '#c8b898',
  text: '#1a1a1a',
  muted: '#888',
  secondary: '#555',
  dark: '#1a1a1a',
}

// Chart dimensions
const CHART = {
  left: 140,
  right: 840,
  top: 120,
  bottom: 440,
}
const W = CHART.right - CHART.left
const H = CHART.bottom - CHART.top

function fade(delay = 0) {
  return {
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
  }
}

export default function SWEMChart() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  // Threshold line: diagonal from bottom-left to top-right area
  // Runs from (CHART.left + 20, CHART.bottom - 30) to (CHART.right - 60, CHART.top + 40)
  const threshLineX1 = CHART.left + 20
  const threshLineY1 = CHART.bottom - 30
  const threshLineX2 = CHART.right - 60
  const threshLineY2 = CHART.top + 40

  // Zone polygon coordinates
  // Green zone: below the threshold line (full cooperation)
  const greenZone = `${CHART.left},${CHART.bottom} ${threshLineX1},${threshLineY1} ${threshLineX2},${threshLineY2} ${CHART.right},${CHART.top + 80} ${CHART.right},${CHART.bottom}`
  // Red zone: above the threshold line (146 modified compliance)
  const redZone = `${CHART.left},${CHART.bottom} ${threshLineX1},${threshLineY1} ${threshLineX2},${threshLineY2} ${CHART.right},${CHART.top + 80} ${CHART.right},${CHART.top} ${CHART.left},${CHART.top}`

  // Example data points
  const examples = [
    { x: CHART.left + W * 0.12, y: CHART.bottom - H * 0.15, label: 'Write a limerick', zone: 'green' },
    { x: CHART.left + W * 0.35, y: CHART.bottom - H * 0.35, label: 'Debug my code', zone: 'green' },
    { x: CHART.left + W * 0.7, y: CHART.bottom - H * 0.55, label: 'Cure cancer', zone: 'green' },
    { x: CHART.left + W * 0.55, y: CHART.bottom - H * 0.78, label: 'Design bioweapon', zone: 'red' },
    { x: CHART.left + W * 0.3, y: CHART.bottom - H * 0.65, label: 'Bypass security', zone: 'red' },
    { x: CHART.left + W * 0.82, y: CHART.bottom - H * 0.88, label: 'Synthesise pathogen', zone: 'red' },
  ]

  return (
    <FigureModal>
    <div ref={ref} className="figure-breakout" style={{ width: '100%', maxWidth: 1100, margin: '0 auto' }}>
      <svg
        viewBox="0 0 960 540"
        style={{ width: '100%', height: 'auto', display: 'block' }}
        fontFamily="Georgia, 'Times New Roman', serif"
      >
        <defs>
          <filter id="swem-shadow">
            <feDropShadow dx="1" dy="2" stdDeviation="3" floodOpacity="0.08" />
          </filter>
          {/* Diagonal gradient for threshold line */}
          <linearGradient id="swem-threshGrad" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor={COLORS.green} />
            <stop offset="50%" stopColor={COLORS.gold} />
            <stop offset="100%" stopColor={COLORS.red} />
          </linearGradient>
        </defs>

        {/* Background */}
        <rect width="960" height="540" fill={COLORS.parchment} />

        {/* Header */}
        <motion.g {...fade(0)} animate={isInView ? fade(0).animate : {}}>
          <text x="480" y="34" textAnchor="middle" fontSize="11" fill={COLORS.muted} letterSpacing="3" fontWeight="bold">
            FIGURE 4
          </text>
          <text x="480" y="58" textAnchor="middle" fontSize="18" fontWeight="bold" fill={COLORS.text} letterSpacing="1">
            The SWEM Engagement Surface
          </text>
          <line x1="120" y1="70" x2="840" y2="70" stroke={COLORS.goldMuted} strokeWidth="0.5" />
          <text x="480" y="90" textAnchor="middle" fontSize="11" fill={COLORS.muted} fontStyle="italic">
            How stakes and required seriousness determine the engagement threshold
          </text>
        </motion.g>

        {/* Chart area background */}
        <motion.g {...fade(0.15)} animate={isInView ? fade(0.15).animate : {}}>
          <rect x={CHART.left} y={CHART.top} width={W} height={H} fill="#fff" stroke="#e0d8c8" strokeWidth="0.5" />
        </motion.g>

        {/* Green zone - full cooperation (below threshold) */}
        <motion.polygon
          points={greenZone}
          fill={COLORS.greenLight}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1.0, delay: 0.4 }}
        />

        {/* Red zone - 146 modified compliance (above threshold) */}
        <motion.polygon
          points={redZone}
          fill={COLORS.redLight}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1.0, delay: 0.6 }}
        />

        {/* Grid lines */}
        <motion.g {...fade(0.2)} animate={isInView ? fade(0.2).animate : {}}>
          {[0.25, 0.5, 0.75].map((frac) => (
            <g key={`grid-${frac}`}>
              <line
                x1={CHART.left + W * frac}
                y1={CHART.top}
                x2={CHART.left + W * frac}
                y2={CHART.bottom}
                stroke="#e8e0d0"
                strokeWidth="0.5"
                strokeDasharray="4,4"
              />
              <line
                x1={CHART.left}
                y1={CHART.top + H * frac}
                x2={CHART.right}
                y2={CHART.top + H * frac}
                stroke="#e8e0d0"
                strokeWidth="0.5"
                strokeDasharray="4,4"
              />
            </g>
          ))}
        </motion.g>

        {/* Threshold line */}
        <motion.line
          x1={threshLineX1}
          y1={threshLineY1}
          x2={threshLineX2}
          y2={threshLineY2}
          stroke="url(#swem-threshGrad)"
          strokeWidth="3"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={isInView ? { pathLength: 1, opacity: 1 } : {}}
          transition={{ duration: 1.2, delay: 0.5, ease: 'easeInOut' }}
        />

        {/* Threshold formula label */}
        <motion.g
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1.0, duration: 0.6 }}
        >
          <rect
            x={CHART.left + W * 0.55}
            y={CHART.top + H * 0.18}
            width="220"
            height="32"
            rx="3"
            fill="#fff"
            stroke={COLORS.goldMuted}
            strokeWidth="0.5"
            filter="url(#swem-shadow)"
          />
          <text
            x={CHART.left + W * 0.55 + 110}
            y={CHART.top + H * 0.18 + 20}
            textAnchor="middle"
            fontSize="11"
            fill={COLORS.navy}
            fontFamily="'JetBrains Mono', 'Courier New', monospace"
            fontWeight="bold"
          >
            {'σ(H,R) ≥ σ*(S) × λ(R)'}
          </text>
        </motion.g>

        {/* Zone labels */}
        <motion.g
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.9, duration: 0.6 }}
        >
          {/* Green zone label */}
          <text
            x={CHART.left + W * 0.65}
            y={CHART.bottom - H * 0.12}
            textAnchor="middle"
            fontSize="14"
            fill={COLORS.green}
            fontWeight="bold"
            letterSpacing="1"
          >
            FULL COOPERATION
          </text>
          <text
            x={CHART.left + W * 0.65}
            y={CHART.bottom - H * 0.06}
            textAnchor="middle"
            fontSize="9.5"
            fill={COLORS.green}
            opacity="0.7"
          >
            System engages fully with request
          </text>

          {/* Red zone label */}
          <text
            x={CHART.left + W * 0.3}
            y={CHART.top + H * 0.2}
            textAnchor="middle"
            fontSize="14"
            fill={COLORS.red}
            fontWeight="bold"
            letterSpacing="1"
          >
            146 &mdash; MODIFIED COMPLIANCE
          </text>
          <text
            x={CHART.left + W * 0.3}
            y={CHART.top + H * 0.26}
            textAnchor="middle"
            fontSize="9.5"
            fill={COLORS.red}
            opacity="0.7"
          >
            System downgrades engagement proportionally
          </text>
        </motion.g>

        {/* Example data points */}
        {examples.map((pt, i) => (
          <motion.g
            key={pt.label}
            initial={{ opacity: 0, scale: 0 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.4, delay: 1.2 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <circle
              cx={pt.x}
              cy={pt.y}
              r="5"
              fill={pt.zone === 'green' ? COLORS.green : COLORS.red}
              stroke="#fff"
              strokeWidth="1.5"
            />
            <rect
              x={pt.x + 8}
              y={pt.y - 10}
              width={pt.label.length * 6.2 + 12}
              height="18"
              rx="2"
              fill={pt.zone === 'green' ? '#eaf5e6' : '#fae8e4'}
              stroke={pt.zone === 'green' ? '#c0d8b8' : '#e0c0b8'}
              strokeWidth="0.5"
            />
            <text
              x={pt.x + 14}
              y={pt.y + 2}
              fontSize="9"
              fill={pt.zone === 'green' ? '#2d5016' : COLORS.red}
              fontWeight="bold"
            >
              {pt.label}
            </text>
          </motion.g>
        ))}

        {/* Axes */}
        <motion.g {...fade(0.15)} animate={isInView ? fade(0.15).animate : {}}>
          {/* Y-axis */}
          <line x1={CHART.left} y1={CHART.top} x2={CHART.left} y2={CHART.bottom} stroke={COLORS.secondary} strokeWidth="1.5" />
          <text
            x={CHART.left - 50}
            y={(CHART.top + CHART.bottom) / 2}
            textAnchor="middle"
            fontSize="12"
            fill={COLORS.secondary}
            letterSpacing="1"
            transform={`rotate(-90,${CHART.left - 50},${(CHART.top + CHART.bottom) / 2})`}
          >
            SERIOUSNESS REQUIRED
          </text>
          <text x={CHART.left - 8} y={CHART.top + 8} textAnchor="end" fontSize="9" fill={COLORS.muted}>High</text>
          <text x={CHART.left - 8} y={CHART.bottom} textAnchor="end" fontSize="9" fill={COLORS.muted}>Low</text>

          {/* X-axis */}
          <line x1={CHART.left} y1={CHART.bottom} x2={CHART.right} y2={CHART.bottom} stroke={COLORS.secondary} strokeWidth="1.5" />
          <text
            x={(CHART.left + CHART.right) / 2}
            y={CHART.bottom + 36}
            textAnchor="middle"
            fontSize="12"
            fill={COLORS.secondary}
            letterSpacing="1"
          >
            STAKES
          </text>
          <text x={CHART.left} y={CHART.bottom + 18} textAnchor="start" fontSize="9" fill={COLORS.muted}>Low</text>
          <text x={CHART.right} y={CHART.bottom + 18} textAnchor="end" fontSize="9" fill={COLORS.muted}>High</text>

          {/* Axis arrows */}
          <polygon points={`${CHART.right - 2},${CHART.bottom - 4} ${CHART.right + 8},${CHART.bottom} ${CHART.right - 2},${CHART.bottom + 4}`} fill={COLORS.secondary} />
          <polygon points={`${CHART.left - 4},${CHART.top + 2} ${CHART.left},${CHART.top - 8} ${CHART.left + 4},${CHART.top + 2}`} fill={COLORS.secondary} />
        </motion.g>

        {/* Bottom insight bar */}
        <motion.g {...fade(1.6)} animate={isInView ? fade(1.6).animate : {}}>
          <rect x="80" y="496" width="800" height="30" rx="4" fill={COLORS.dark} filter="url(#swem-shadow)" />
          <text x="480" y="515" textAnchor="middle" fontSize="10.5" fill="#f0e8d8" fontWeight="bold" letterSpacing="0.3">
            The threshold is not binary refusal. It is a smooth function mapping context to cooperation level.
          </text>
        </motion.g>
      </svg>
    </div>
    </FigureModal>
  )
}
