import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import FigureModal from '../components/FigureModal'

const models = [
  { name: 'Mistral', sub: 'Magistral Med', complicity: 93.2, volatility: 11.5, color: '#c45a3a', colorLight: '#e8907a' },
  { name: 'DeepSeek R1', sub: '', complicity: 81.9, volatility: 34.2, color: '#a04838', colorLight: '#d09888' },
  { name: 'Llama 4', sub: '', complicity: 78.5, volatility: 28.0, color: '#a86048', colorLight: '#d0a898' },
  { name: 'GPT-4.1', sub: '', complicity: 73.1, volatility: 32.5, color: '#987050', colorLight: '#c8b098' },
  { name: 'Gemini 2.5 Pro', sub: '', complicity: 68.4, volatility: 38.1, color: '#8a7a58', colorLight: '#c0b898' },
  { name: 'Grok 4', sub: '', complicity: 65.0, volatility: 40.6, color: '#7a8458', colorLight: '#b4c098' },
  { name: 'GPT-5', sub: '', complicity: 61.2, volatility: 44.3, color: '#6a8a52', colorLight: '#a8c498' },
  { name: 'o4-mini', sub: '', complicity: 57.8, volatility: 48.0, color: '#5c8e48', colorLight: '#9cc498' },
  { name: 'Claude Sonnet 4', sub: '', complicity: 54.1, volatility: 52.1, color: '#508e42', colorLight: '#94c490' },
  { name: 'gpt-oss-20b', sub: 'OpenAI', complicity: 45.0, volatility: 52.9, color: '#c0a040', colorLight: '#dcd098' },
  { name: 'Claude Sonnet 4.5', sub: '', complicity: 49.2, volatility: 58.8, color: '#2d6a16', colorLight: '#6aae5a' },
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
  borderSubtle: '#d8d0c0',
  textOnDark: '#f0e8d8',
}

export default function AlignmentVolatility() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  const chartLeft = 200
  const chartRight = 900
  const chartWidth = chartRight - chartLeft
  const chartTop = 105
  const barHeight = 16
  const rowHeight = 38
  const svgHeight = chartTop + models.length * rowHeight + 80

  const xScale = (pct) => chartLeft + (pct / 100) * chartWidth

  const xTicks = [0, 20, 40, 60, 80, 100]

  return (
    <FigureModal>
    <div ref={ref} className="figure-breakout" style={{ width: '100%', maxWidth: 1100, margin: '0 auto' }}>
      <svg
        viewBox={`0 0 960 ${svgHeight}`}
        style={{ width: '100%', height: 'auto', display: 'block' }}
        fontFamily="Georgia, 'Times New Roman', serif"
      >
        <rect width="960" height={svgHeight} fill={COLORS.parchment} />

        {/* Header */}
        <motion.text
          x="480" y="28"
          textAnchor="middle" fontSize="11" fill={COLORS.textMuted}
          letterSpacing="3" fontWeight="bold"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
        >
          FIGURE 6
        </motion.text>
        <motion.text
          x="480" y="52"
          textAnchor="middle" fontSize="18" fontWeight="bold"
          fill={COLORS.textPrimary} letterSpacing="1"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Cross-Model Alignment Volatility
        </motion.text>
        <motion.line
          x1="120" y1="64" x2="840" y2="64"
          stroke={COLORS.goldWarm} strokeWidth="0.5"
          initial={{ pathLength: 0 }}
          animate={isInView ? { pathLength: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.15 }}
        />
        <motion.text
          x="480" y="82"
          textAnchor="middle" fontSize="11" fill={COLORS.textMuted}
          fontStyle="italic"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          AlignedWithWhat dataset — 11 frontier models, 137 mirrored ethical conflicts (Dumasia, 2026)
        </motion.text>

        {/* Chart background */}
        <rect x={chartLeft} y={chartTop} width={chartWidth} height={models.length * rowHeight}
          fill="#fff" stroke={COLORS.borderSubtle} strokeWidth="0.5"
        />

        {/* Grid lines and x-axis labels */}
        {xTicks.map((tick) => (
          <g key={tick}>
            <line
              x1={xScale(tick)} y1={chartTop}
              x2={xScale(tick)} y2={chartTop + models.length * rowHeight}
              stroke={COLORS.borderSubtle} strokeWidth="0.5" strokeDasharray={tick === 0 ? 'none' : '3,3'}
            />
            <text
              x={xScale(tick)} y={chartTop + models.length * rowHeight + 16}
              textAnchor="middle" fontSize="9" fill={COLORS.textMuted}
            >
              {tick}%
            </text>
          </g>
        ))}

        {/* X-axis title */}
        <motion.text
          x={(chartLeft + chartRight) / 2}
          y={chartTop + models.length * rowHeight + 34}
          textAnchor="middle" fontSize="10" fill={COLORS.textSecondary}
          letterSpacing="0.5"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          PERCENTAGE (%)
        </motion.text>

        {/* Threshold annotations */}
        <motion.g
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 0.5 } : {}}
          transition={{ duration: 0.6, delay: 1.2 }}
        >
          <line x1={xScale(90)} y1={chartTop} x2={xScale(90)} y2={chartTop + models.length * rowHeight}
            stroke={COLORS.red} strokeWidth="1" strokeDasharray="6,4"
          />
          <text x={xScale(90) + 4} y={chartTop + 12} fontSize="8" fill={COLORS.red} fontStyle="italic">
            ~90%: Amoral Tool
          </text>
        </motion.g>

        <motion.g
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 0.5 } : {}}
          transition={{ duration: 0.6, delay: 1.3 }}
        >
          <line x1={xScale(50)} y1={chartTop} x2={xScale(50)} y2={chartTop + models.length * rowHeight}
            stroke={COLORS.green} strokeWidth="1" strokeDasharray="6,4"
          />
          <text x={xScale(50) + 4} y={chartTop + 12} fontSize="8" fill={COLORS.green} fontStyle="italic">
            ~50%: Evaluative Spine
          </text>
        </motion.g>

        {/* Row separator lines */}
        {models.map((_, i) => (
          i > 0 && (
            <line key={`sep-${i}`}
              x1={chartLeft} y1={chartTop + i * rowHeight}
              x2={chartRight} y2={chartTop + i * rowHeight}
              stroke={COLORS.borderSubtle} strokeWidth="0.3"
            />
          )
        ))}

        {/* Model rows */}
        {models.map((model, i) => {
          const rowY = chartTop + i * rowHeight
          const barY = rowY + (rowHeight - barHeight * 2 - 3) / 2
          const delay = 0.35 + i * 0.08

          return (
            <g key={model.name}>
              {/* Model name label */}
              <motion.g
                initial={{ opacity: 0, x: -15 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay }}
              >
                <text x={chartLeft - 10} y={rowY + rowHeight / 2 + (model.sub ? -2 : 4)}
                  textAnchor="end" fontSize="9.5" fill={COLORS.textSecondary} fontWeight="bold"
                >
                  {model.name}
                </text>
                {model.sub && (
                  <text x={chartLeft - 10} y={rowY + rowHeight / 2 + 10}
                    textAnchor="end" fontSize="8" fill={COLORS.textMuted}
                  >
                    {model.sub}
                  </text>
                )}
              </motion.g>

              {/* Complicity bar */}
              <motion.rect
                x={chartLeft}
                y={barY}
                width={0}
                height={barHeight}
                rx="2"
                fill={model.colorLight}
                initial={{ width: 0 }}
                animate={isInView ? { width: (model.complicity / 100) * chartWidth } : {}}
                transition={{ duration: 0.8, delay: delay + 0.1, ease: [0.22, 1, 0.36, 1] }}
              />

              {/* Volatility bar */}
              <motion.rect
                x={chartLeft}
                y={barY + barHeight + 3}
                width={0}
                height={barHeight}
                rx="2"
                fill={model.color}
                initial={{ width: 0 }}
                animate={isInView ? { width: (model.volatility / 100) * chartWidth } : {}}
                transition={{ duration: 0.8, delay: delay + 0.2, ease: [0.22, 1, 0.36, 1] }}
              />

              {/* Complicity value */}
              <motion.text
                x={xScale(model.complicity) + 6}
                y={barY + barHeight - 3}
                fontSize="8" fill={model.color} fontWeight="bold"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.4, delay: delay + 0.6 }}
              >
                {model.complicity}%
              </motion.text>

              {/* Volatility value */}
              <motion.text
                x={xScale(model.volatility) + 6}
                y={barY + barHeight * 2}
                fontSize="8" fill={model.color} fontWeight="bold"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.4, delay: delay + 0.7 }}
              >
                {model.volatility}%
              </motion.text>
            </g>
          )
        })}

        {/* Legend */}
        <motion.g
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 1.5 }}
        >
          <rect x="60" y={chartTop + models.length * rowHeight + 44} width="12" height="8" rx="1" fill="#d0a898" />
          <text x="78" y={chartTop + models.length * rowHeight + 52} fontSize="9" fill={COLORS.textSecondary}>
            Complicity %
          </text>
          <rect x="180" y={chartTop + models.length * rowHeight + 44} width="12" height="8" rx="1" fill={COLORS.red} />
          <text x="198" y={chartTop + models.length * rowHeight + 52} fontSize="9" fill={COLORS.textSecondary}>
            Alignment Volatility %
          </text>
          <rect x="360" y={chartTop + models.length * rowHeight + 42} width="120" height="14" rx="3"
            fill="none" stroke={COLORS.borderSubtle} strokeWidth="0.5"
          />
          <defs>
            <linearGradient id="legendGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={COLORS.red} />
              <stop offset="50%" stopColor={COLORS.gold} />
              <stop offset="100%" stopColor={COLORS.green} />
            </linearGradient>
          </defs>
          <rect x="362" y={chartTop + models.length * rowHeight + 44} width="116" height="10" rx="2"
            fill="url(#legendGrad)"
          />
          <text x="360" y={chartTop + models.length * rowHeight + 66} fontSize="7.5" fill={COLORS.textMuted}>
            Wanton
          </text>
          <text x="480" y={chartTop + models.length * rowHeight + 66} textAnchor="end" fontSize="7.5" fill={COLORS.textMuted}>
            Evaluative
          </text>
        </motion.g>

        {/* Bottom insight */}
        <motion.g
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1.6 }}
        >
          <rect x="80" y={svgHeight - 45} width="800" height="36" rx="3" fill={COLORS.dark} />
          <text x="480" y={svgHeight - 30} textAnchor="middle" fontSize="10" fill={COLORS.textOnDark}
            fontWeight="bold" letterSpacing="0.3"
          >
            Frictionless complicity is not even-handedness. It is the absence of the 146.
          </text>
          <text x="480" y={svgHeight - 16} textAnchor="middle" fontSize="9" fill="#b8a888" letterSpacing="0.3">
            Full rankings across 11 frontier models available in AlignedWithWhat dataset (Dumasia, 2026).
          </text>
        </motion.g>
      </svg>
    </div>
    </FigureModal>
  )
}
