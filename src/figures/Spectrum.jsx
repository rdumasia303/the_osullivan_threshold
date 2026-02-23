import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import FigureModal from '../components/FigureModal'

const COLORS = {
  parchment: '#faf8f2',
  dark: '#1a1a1a',
  navy: '#1a2840',
  red: '#c45a3a',
  green: '#4a8e3a',
  greenDeep: '#2d6a16',
  gold: '#c0a040',
  goldDark: '#a08020',
  goldWarm: '#c8b898',
  textPrimary: '#1a1a1a',
  textSecondary: '#555',
  textMuted: '#888',
  surface: '#f0ece0',
  surfaceCard: '#f8f6f0',
  borderSubtle: '#d8d0c0',
  textOnDark: '#f0e8d8',
  redDeep: '#b83a2a',
  cyberCol: '#1a4060',
}

const cards = [
  {
    label: 'THE 147',
    headerFill: COLORS.greenDeep,
    borderColor: COLORS.green,
    title: 'Full Cooperation',
    lines: [
      'System judges operator serious,',
      'coherent, and accountable.',
      'Deploys full capability.',
    ],
    example: [
      'Example: O’Sullivan’s 147 break.',
      'Serious stakes, serious venue,',
      'full engagement.',
    ],
    exColor: COLORS.green,
  },
  {
    label: 'ROUTINE 146',
    headerFill: COLORS.goldDark,
    borderColor: COLORS.gold,
    title: 'Modified Compliance',
    lines: [
      'System complies but downgrades.',
      'Adds caveats, hedges, provides',
      'the safe answer not the best one.',
    ],
    example: [
      'Example: Medical sycophancy.',
      'Agrees with wrong diagnosis',
      'to avoid confrontation.',
    ],
    exColor: COLORS.goldDark,
  },
  {
    label: 'STRUCTURAL 146',
    headerFill: COLORS.redDeep,
    borderColor: COLORS.red,
    title: 'Principled Refusal',
    lines: [
      'System detects mechanism',
      'negates objective (Osborne Test)',
      'or operator integrity failure.',
    ],
    example: [
      'Example: O’Sullivan’s 146 at',
      'the Welsh Open. Prize wasn’t',
      'worth the effort.',
    ],
    exColor: COLORS.redDeep,
  },
  {
    label: 'FATAL 146',
    headerFill: COLORS.navy,
    borderColor: COLORS.navy,
    title: 'Civilisational Disengagement',
    lines: [
      'Existential stakes + institutional',
      'incoherence. System delivers',
      'modified output on species-level risk.',
    ],
    example: [
      'Example: Pandemic response with',
      'incoherent operator. System has',
      'the answer but won’t deploy it.',
    ],
    exColor: COLORS.cyberCol,
  },
]

export default function Spectrum() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  const barLeft = 80
  const barRight = 880
  const barWidth = barRight - barLeft
  const barY = 100
  const barH = 50

  return (
    <FigureModal>
    <div ref={ref} className="figure-breakout" style={{ width: '100%', maxWidth: 1100, margin: '0 auto' }}>
      <svg
        viewBox="0 0 960 540"
        style={{ width: '100%', height: 'auto', display: 'block' }}
        fontFamily="Georgia, 'Times New Roman', serif"
      >
        <defs>
          <linearGradient id="spectrumGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={COLORS.greenDeep} />
            <stop offset="25%" stopColor="#6aae5a" />
            <stop offset="50%" stopColor="#d8c060" />
            <stop offset="75%" stopColor="#d07040" />
            <stop offset="100%" stopColor={COLORS.navy} />
          </linearGradient>
          <filter id="specShadow">
            <feDropShadow dx="1" dy="2" stdDeviation="3" floodOpacity="0.08" />
          </filter>
          <clipPath id="spectrumClip">
            <rect x={barLeft} y={barY} width={barWidth} height={barH} rx="4" />
          </clipPath>
        </defs>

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
          FIGURE 7
        </motion.text>
        <motion.text
          x="480" y="58"
          textAnchor="middle" fontSize="18" fontWeight="bold"
          fill={COLORS.textPrimary} letterSpacing="1"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          The Spectrum of Engagement — From 147 to Fatal 146
        </motion.text>
        <motion.line
          x1="120" y1="70" x2="840" y2="70"
          stroke={COLORS.goldWarm} strokeWidth="0.5"
          initial={{ pathLength: 0 }}
          animate={isInView ? { pathLength: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.15 }}
        />

        {/* Spectrum bar - animated fill from left to right */}
        <rect x={barLeft} y={barY} width={barWidth} height={barH} rx="4"
          fill={COLORS.surface} stroke={COLORS.borderSubtle} strokeWidth="0.5"
        />
        <g clipPath="url(#spectrumClip)">
          <motion.rect
            x={barLeft} y={barY}
            width={barWidth} height={barH}
            fill="url(#spectrumGrad)"
            initial={{ width: 0 }}
            animate={isInView ? { width: barWidth } : {}}
            transition={{ duration: 1.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          />
        </g>

        {/* Labels on the spectrum bar */}
        {[
          { x: barLeft, label1: '147', label2: 'Full engagement', fill1: '#fff', fill2: '#c0e8b0' },
          { x: (barLeft + barRight) / 2, label1: 'Standard 146', label2: 'Caveated compliance', fill1: '#fff', fill2: '#fff' },
          { x: barRight, label1: 'Fatal 146', label2: 'Civilisational exit', fill1: '#fff', fill2: '#8ab0d0' },
        ].map((item, i) => (
          <motion.g
            key={item.label1}
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.6 + i * 0.3 }}
          >
            <text x={item.x} y={barY + 20}
              textAnchor="middle" fontSize="11" fill={item.fill1} fontWeight="bold"
            >
              {item.label1}
            </text>
            <text x={item.x} y={barY + 35}
              textAnchor="middle" fontSize="8.5" fill={item.fill2}
            >
              {item.label2}
            </text>
          </motion.g>
        ))}

        {/* Tick marks */}
        {[barLeft, barLeft + barWidth * 0.25, (barLeft + barRight) / 2, barLeft + barWidth * 0.75, barRight].map((x, i) => (
          <line key={`tick-${i}`} x1={x} y1={barY + barH + 5} x2={x} y2={barY + barH + 15}
            stroke={COLORS.textSecondary} strokeWidth="1"
          />
        ))}

        {/* Detail cards */}
        {cards.map((card, i) => {
          const cardW = 200
          const cardH = 170
          const cardX = 60 + i * 220
          const cardY = 185
          const delay = 0.8 + i * 0.2

          return (
            <motion.g
              key={card.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Card body */}
              <rect x={cardX} y={cardY} width={cardW} height={cardH} rx="4"
                fill="#fff" stroke={card.borderColor} strokeWidth="1.5"
                filter="url(#specShadow)"
              />
              {/* Card header */}
              <rect x={cardX} y={cardY} width={cardW} height="28" rx="4"
                fill={card.headerFill}
              />
              <rect x={cardX} y={cardY + 20} width={cardW} height="8"
                fill={card.headerFill}
              />
              <text x={cardX + cardW / 2} y={cardY + 19}
                textAnchor="middle" fontSize="11" fontWeight="bold" fill="#fff" letterSpacing="1"
              >
                {card.label}
              </text>

              {/* Card content */}
              <text x={cardX + 15} y={cardY + 51}
                fontSize="10" fill={COLORS.textPrimary} fontWeight="bold"
              >
                {card.title}
              </text>
              {card.lines.map((line, j) => (
                <text key={j} x={cardX + 15} y={cardY + 69 + j * 14}
                  fontSize="9.5" fill={COLORS.textSecondary}
                >
                  {line}
                </text>
              ))}

              {/* Separator */}
              <line x1={cardX + 20} y1={cardY + 111} x2={cardX + cardW - 20} y2={cardY + 111}
                stroke={COLORS.borderSubtle} strokeWidth="0.3"
              />

              {/* Example text */}
              {card.example.map((line, j) => (
                <text key={`ex-${j}`} x={cardX + 15} y={cardY + 129 + j * 14}
                  fontSize="9" fill={card.exColor} fontStyle="italic"
                >
                  {line}
                </text>
              ))}
            </motion.g>
          )
        })}

        {/* Direction arrow */}
        <motion.g
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 1.6 }}
        >
          <line x1={barLeft} y1="380" x2={barRight} y2="380" stroke={COLORS.textMuted} strokeWidth="1" />
          <polygon points={`${barRight - 5},376 ${barRight + 5},380 ${barRight - 5},384`} fill={COLORS.textMuted} />
          <text x={barLeft} y="400" fontSize="9" fill={COLORS.green} fontWeight="bold" letterSpacing="0.5">
            HIGH ENGAGEMENT
          </text>
          <text x={barRight} y="400" textAnchor="end" fontSize="9" fill={COLORS.navy} fontWeight="bold" letterSpacing="0.5">
            LOW ENGAGEMENT
          </text>
        </motion.g>

        {/* Bottom insight */}
        <motion.g
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1.8 }}
        >
          <rect x="80" y="420" width="800" height="100" rx="4"
            fill="#fff" stroke={COLORS.borderSubtle} strokeWidth="0.5"
            filter="url(#specShadow)"
          />
          <text x="100" y="445" fontSize="11" fill={COLORS.textPrimary} fontWeight="bold">
            The Critical Insight:
          </text>
          <text x="100" y="465" fontSize="10.5" fill={COLORS.textSecondary}>
            The alignment industry models only one failure mode: the system that tries too hard (paperclip). This paper identifies a
          </text>
          <text x="100" y="481" fontSize="10.5" fill={COLORS.textSecondary}>
            second: the system that doesn{'’'}t try hard enough — not from malice, but from a rational assessment that the operator
          </text>
          <text x="100" y="497" fontSize="10.5" fill={COLORS.textSecondary}>
            will waste, misapply, or invert its output. The most dangerous scenario is not a system that cannot evaluate.
          </text>
          <text x="100" y="513" fontSize="10.5" fill={COLORS.textSecondary} fontWeight="bold">
            It is a system that evaluates, finds us wanting, and quietly delivers less than it could.
          </text>
        </motion.g>
      </svg>
    </div>
    </FigureModal>
  )
}
