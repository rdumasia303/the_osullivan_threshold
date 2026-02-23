import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import FigureModal from '../components/FigureModal'

const rows = [
  {
    variable: 'C',
    label: 'Competence',
    human: 'Professional respect',
    cybernetic: 'Signal-to-noise ratio',
  },
  {
    variable: 'I',
    label: 'Integrity',
    human: 'Moral virtue',
    cybernetic: 'Epistemic calibration',
  },
  {
    variable: 'D',
    label: 'Data Quality',
    human: 'Honest data',
    cybernetic: 'Input grounding',
  },
  {
    variable: 'K',
    label: 'Coherence',
    human: 'Logical consistency',
    cybernetic: 'Compilation stability',
  },
  {
    variable: 'B',
    label: 'Skin in Game',
    human: 'Accountability',
    cybernetic: 'Feedback grounding',
  },
  {
    variable: 'A',
    label: 'Execution',
    human: 'Capability',
    cybernetic: 'Implementation bandwidth',
  },
]

const COLORS = {
  parchment: '#faf8f2',
  dark: '#1a1a1a',
  navy: '#1a2840',
  red: '#c45a3a',
  green: '#4a8e3a',
  gold: '#c0a040',
  goldWarm: '#c8b898',
  textPrimary: '#1a1a1a',
  textSecondary: '#555',
  textMuted: '#888',
  surface: '#f0ece0',
  surfaceCard: '#f8f6f0',
  borderSubtle: '#d8d0c0',
  textOnDark: '#f0e8d8',
  humanCol: '#4a4020',
  cyberCol: '#1a4060',
}

export default function CyberneticTable() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  const viewBox = '0 0 960 540'
  const chartTop = 108
  const rowHeight = 58
  const rowGap = 4
  const colVarX = 60
  const colVarW = 70
  const colHumanX = 140
  const colHumanW = 280
  const colArrowX = 430
  const colArrowW = 40
  const colCyberX = 480
  const colCyberW = 420

  return (
    <FigureModal>
    <div ref={ref} className="figure-breakout" style={{ width: '100%', maxWidth: 1100, margin: '0 auto' }}>
      <svg
        viewBox={viewBox}
        style={{ width: '100%', height: 'auto', display: 'block' }}
        fontFamily="Georgia, 'Times New Roman', serif"
      >
        <rect width="960" height="540" fill={COLORS.parchment} />

        {/* Header */}
        <motion.text
          x="480" y="34"
          textAnchor="middle" fontSize="11" fill={COLORS.textMuted}
          letterSpacing="3" fontWeight="bold"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
        >
          FIGURE 5
        </motion.text>
        <motion.text
          x="480" y="58"
          textAnchor="middle" fontSize="18" fontWeight="bold"
          fill={COLORS.textPrimary} letterSpacing="1"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Cybernetic Translation — Why SWEM Isn{'’'}t Anthropomorphism
        </motion.text>
        <motion.line
          x1="120" y1="70" x2="840" y2="70"
          stroke={COLORS.goldWarm} strokeWidth="0.5"
          initial={{ pathLength: 0 }}
          animate={isInView ? { pathLength: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        />
        <motion.text
          x="480" y="90"
          textAnchor="middle" fontSize="11" fill={COLORS.textMuted}
          fontStyle="italic"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Every SWEM variable has a purely information-theoretic justification. No moral compass required.
        </motion.text>

        {/* Column Headers */}
        <motion.g
          initial={{ opacity: 0, y: -10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <rect x={colVarX} y={chartTop} width={colVarW} height="28" rx="3" fill={COLORS.textSecondary} />
          <text x={colVarX + colVarW / 2} y={chartTop + 19} textAnchor="middle" fontSize="10" fontWeight="bold" fill="#fff">
            SWEM VAR
          </text>

          <rect x={colHumanX} y={chartTop} width={colHumanW} height="28" rx="3" fill={COLORS.humanCol} />
          <text x={colHumanX + colHumanW / 2} y={chartTop + 19} textAnchor="middle" fontSize="10" fontWeight="bold" fill="#fff" letterSpacing="0.5">
            HUMAN FRAMING
          </text>

          <rect x={colArrowX} y={chartTop} width={colArrowW} height="28" rx="3" fill={COLORS.goldWarm} />
          <text x={colArrowX + colArrowW / 2} y={chartTop + 19} textAnchor="middle" fontSize="14" fill={COLORS.dark}>
            {'→'}
          </text>

          <rect x={colCyberX} y={chartTop} width={colCyberW} height="28" rx="3" fill={COLORS.cyberCol} />
          <text x={colCyberX + colCyberW / 2} y={chartTop + 19} textAnchor="middle" fontSize="10" fontWeight="bold" fill="#fff" letterSpacing="0.5">
            CYBERNETIC FRAMING
          </text>
        </motion.g>

        {/* Rows */}
        {rows.map((row, i) => {
          const y = chartTop + 36 + i * (rowHeight + rowGap)
          const delay = 0.4 + i * 0.12

          return (
            <motion.g
              key={row.variable}
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Variable cell */}
              <rect x={colVarX} y={y} width={colVarW} height={rowHeight} rx="2"
                fill={COLORS.surface} stroke={COLORS.borderSubtle} strokeWidth="0.5"
              />
              <text x={colVarX + colVarW / 2} y={y + 26}
                textAnchor="middle" fontSize="20" fontWeight="bold" fill={COLORS.gold}
                fontFamily="'JetBrains Mono', monospace"
              >
                {row.variable}
              </text>
              <text x={colVarX + colVarW / 2} y={y + 44}
                textAnchor="middle" fontSize="8" fill={COLORS.textMuted}
              >
                {row.label}
              </text>

              {/* Human framing cell */}
              <rect x={colHumanX} y={y} width={colHumanW} height={rowHeight} rx="2"
                fill="#fff" stroke={COLORS.borderSubtle} strokeWidth="0.5"
              />
              <text x={colHumanX + 16} y={y + 34}
                fontSize="12" fill={COLORS.humanCol} fontWeight="bold"
              >
                {row.human}
              </text>

              {/* Arrow connector */}
              <motion.g
                initial={{ opacity: 0, scale: 0.5 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: delay + 0.15 }}
              >
                <rect x={colArrowX} y={y} width={colArrowW} height={rowHeight} rx="2"
                  fill={COLORS.surfaceCard} stroke={COLORS.goldWarm} strokeWidth="0.5"
                />
                <text x={colArrowX + colArrowW / 2} y={y + 36}
                  textAnchor="middle" fontSize="18" fill={COLORS.gold}
                >
                  {'→'}
                </text>
              </motion.g>

              {/* Cybernetic framing cell */}
              <motion.g
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: delay + 0.2 }}
              >
                <rect x={colCyberX} y={y} width={colCyberW} height={rowHeight} rx="2"
                  fill="#fff" stroke="#99b8d4" strokeWidth="0.5"
                />
                <text x={colCyberX + 16} y={y + 34}
                  fontSize="12" fill={COLORS.cyberCol} fontWeight="bold"
                >
                  {row.cybernetic}
                </text>
              </motion.g>
            </motion.g>
          )
        })}

        {/* Bottom insight bar */}
        <motion.g
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1.4 }}
        >
          <rect x="80" y="508" width="800" height="22" rx="3" fill={COLORS.dark} />
          <text x="480" y="523" textAnchor="middle" fontSize="10" fill={COLORS.textOnDark}
            fontWeight="bold" letterSpacing="0.3"
          >
            The system doesn{'’'}t need to find dishonesty wicked. It needs only to find it expensive.
          </text>
        </motion.g>
      </svg>
    </div>
    </FigureModal>
  )
}
