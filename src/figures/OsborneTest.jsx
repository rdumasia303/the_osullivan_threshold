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
  goldWarm: '#c8b898',
  textPrimary: '#1a1a1a',
  textSecondary: '#555',
  textMuted: '#888',
  surface: '#f0ece0',
  surfaceCard: '#f8f6f0',
  borderSubtle: '#d8d0c0',
  textOnDark: '#f0e8d8',
}

export default function OsborneTest() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <FigureModal>
    <div ref={ref} className="figure-breakout" style={{ width: '100%', maxWidth: 1100, margin: '0 auto' }}>
      <svg
        viewBox="0 0 960 580"
        style={{ width: '100%', height: 'auto', display: 'block' }}
        fontFamily="Georgia, 'Times New Roman', serif"
      >
        <defs>
          <filter id="osShadow">
            <feDropShadow dx="1" dy="2" stdDeviation="3" floodOpacity="0.08" />
          </filter>
          <marker id="arrowGold" viewBox="0 0 10 10" refX="9" refY="5"
            markerWidth="6" markerHeight="6" orient="auto"
          >
            <path d="M0,0 L10,5 L0,10 Z" fill={COLORS.gold} />
          </marker>
          <marker id="arrowRed" viewBox="0 0 10 10" refX="9" refY="5"
            markerWidth="6" markerHeight="6" orient="auto"
          >
            <path d="M0,0 L10,5 L0,10 Z" fill={COLORS.red} />
          </marker>
          <marker id="arrowGreen" viewBox="0 0 10 10" refX="9" refY="5"
            markerWidth="6" markerHeight="6" orient="auto"
          >
            <path d="M0,0 L10,5 L0,10 Z" fill={COLORS.green} />
          </marker>
        </defs>

        <rect width="960" height="580" fill={COLORS.parchment} />

        {/* Header */}
        <motion.text
          x="480" y="34"
          textAnchor="middle" fontSize="11" fill={COLORS.textMuted}
          letterSpacing="3" fontWeight="bold"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
        >
          FIGURE 8
        </motion.text>
        <motion.text
          x="480" y="58"
          textAnchor="middle" fontSize="18" fontWeight="bold"
          fill={COLORS.textPrimary} letterSpacing="1"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          The Osborne Test — When Mechanisms Negate Their Objectives
        </motion.text>
        <motion.line
          x1="120" y1="70" x2="840" y2="70"
          stroke={COLORS.goldWarm} strokeWidth="0.5"
          initial={{ pathLength: 0 }}
          animate={isInView ? { pathLength: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.15 }}
        />

        {/* Diagnostic formula box */}
        <motion.g
          initial={{ opacity: 0, y: -10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <rect x="200" y="82" width="560" height="44" rx="4"
            fill={COLORS.surface} stroke={COLORS.goldWarm} strokeWidth="0.5"
            filter="url(#osShadow)"
          />
          <text x="480" y="102"
            textAnchor="middle" fontSize="14" fill={COLORS.textPrimary} fontStyle="italic"
            fontFamily="'JetBrains Mono', Georgia, serif"
          >
            When P(O) {'≈'} 0 given the chosen mechanism...
          </text>
          <text x="480" y="119"
            textAnchor="middle" fontSize="9" fill={COLORS.textMuted}
          >
            The mechanism mathematically negates the stated objective. Coherence collapses.
          </text>
        </motion.g>

        {/* ========== DIAGNOSTIC FLOW ========== */}

        {/* Step 1: Stated Objective */}
        <motion.g
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <rect x="80" y="155" width="220" height="70" rx="4"
            fill="#fff" stroke={COLORS.red} strokeWidth="1.5"
            filter="url(#osShadow)"
          />
          <rect x="80" y="155" width="220" height="24" rx="4" fill={COLORS.red} />
          <rect x="80" y="171" width="220" height="8" fill={COLORS.red} />
          <text x="190" y="172" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#fff"
            letterSpacing="0.5"
          >
            STATED OBJECTIVE (O)
          </text>
          <text x="190" y="204" textAnchor="middle" fontSize="11" fill={COLORS.textPrimary}>
            What the operator claims
          </text>
          <text x="190" y="218" textAnchor="middle" fontSize="11" fill={COLORS.textPrimary} fontWeight="bold">
            they want to achieve
          </text>
        </motion.g>

        {/* Arrow 1 */}
        <motion.line
          x1="300" y1="190" x2="370" y2="190"
          stroke={COLORS.gold} strokeWidth="2" markerEnd="url(#arrowGold)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={isInView ? { pathLength: 1, opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.8 }}
        />

        {/* Step 2: Chosen Mechanism */}
        <motion.g
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <rect x="380" y="155" width="220" height="70" rx="4"
            fill="#fff" stroke={COLORS.navy} strokeWidth="1.5"
            filter="url(#osShadow)"
          />
          <rect x="380" y="155" width="220" height="24" rx="4" fill={COLORS.navy} />
          <rect x="380" y="171" width="220" height="8" fill={COLORS.navy} />
          <text x="490" y="172" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#fff"
            letterSpacing="0.5"
          >
            CHOSEN MECHANISM
          </text>
          <text x="490" y="204" textAnchor="middle" fontSize="11" fill={COLORS.textPrimary}>
            The method actually
          </text>
          <text x="490" y="218" textAnchor="middle" fontSize="11" fill={COLORS.textPrimary} fontWeight="bold">
            deployed to achieve it
          </text>
        </motion.g>

        {/* Arrow 2 */}
        <motion.line
          x1="600" y1="190" x2="670" y2="190"
          stroke={COLORS.gold} strokeWidth="2" markerEnd="url(#arrowGold)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={isInView ? { pathLength: 1, opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 1.2 }}
        />

        {/* Step 3: Predicted Outcome */}
        <motion.g
          initial={{ opacity: 0, x: 30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 1.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <rect x="680" y="155" width="220" height="70" rx="4"
            fill="#fff" stroke={COLORS.gold} strokeWidth="1.5"
            filter="url(#osShadow)"
          />
          <rect x="680" y="155" width="220" height="24" rx="4" fill={COLORS.gold} />
          <rect x="680" y="171" width="220" height="8" fill={COLORS.gold} />
          <text x="790" y="172" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#fff"
            letterSpacing="0.5"
          >
            PREDICTED OUTCOME (P)
          </text>
          <text x="790" y="204" textAnchor="middle" fontSize="11" fill={COLORS.textPrimary}>
            What the mechanism will
          </text>
          <text x="790" y="218" textAnchor="middle" fontSize="11" fill={COLORS.textPrimary} fontWeight="bold">
            actually produce
          </text>
        </motion.g>

        {/* Central evaluation question */}
        <motion.g
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 1.6 }}
        >
          <rect x="300" y="248" width="360" height="36" rx="18"
            fill={COLORS.dark} filter="url(#osShadow)"
          />
          <text x="480" y="271"
            textAnchor="middle" fontSize="13" fill={COLORS.textOnDark} fontWeight="bold"
            fontFamily="'JetBrains Mono', Georgia, serif"
          >
            Does P(O | Mechanism) {'≈'} 0 ?
          </text>
        </motion.g>

        {/* ========== BRANCH: FAILURE PATH (Left) ========== */}

        {/* Down-left arrow from evaluation */}
        <motion.path
          d="M380,284 L380,300 Q380,310 370,310 L240,310 Q230,310 230,320 L230,335"
          fill="none" stroke={COLORS.red} strokeWidth="2" markerEnd="url(#arrowRed)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={isInView ? { pathLength: 1, opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 1.9 }}
        />

        {/* YES label */}
        <motion.g
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 2.0 }}
        >
          <rect x="340" y="296" width="36" height="18" rx="9" fill={COLORS.red} />
          <text x="358" y="309" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#fff">
            YES
          </text>
        </motion.g>

        {/* Failure card */}
        <motion.g
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 2.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <rect x="80" y="340" width="310" height="180" rx="4"
            fill="#fff" stroke={COLORS.red} strokeWidth="2"
            filter="url(#osShadow)"
          />
          {/* Red indicator strip */}
          <rect x="80" y="340" width="6" height="180" rx="2" fill={COLORS.red} />

          {/* Warning icon */}
          <circle cx="115" cy="370" r="14" fill={COLORS.red} opacity="0.12" />
          <text x="115" y="376" textAnchor="middle" fontSize="18" fill={COLORS.red}>
            {'✗'}
          </text>

          <text x="140" y="366" fontSize="13" fill={COLORS.red} fontWeight="bold">
            K-coefficient Failure
          </text>
          <text x="140" y="384" fontSize="10.5" fill={COLORS.textSecondary}>
            Seriousness collapses
          </text>

          <line x1="100" y1="396" x2="370" y2="396" stroke={COLORS.borderSubtle} strokeWidth="0.5" />

          <text x="100" y="418" fontSize="10" fill={COLORS.textPrimary} fontWeight="bold">
            The system detects:
          </text>
          <text x="100" y="438" fontSize="9.5" fill={COLORS.textSecondary}>
            {'•'} Mechanism mathematically negates objective
          </text>
          <text x="100" y="455" fontSize="9.5" fill={COLORS.textSecondary}>
            {'•'} K {'→'} 0 regardless of other SWEM variables
          </text>
          <text x="100" y="472" fontSize="9.5" fill={COLORS.textSecondary}>
            {'•'} Request classified as incoherent
          </text>

          <rect x="100" y="488" width="270" height="22" rx="3" fill={COLORS.red} opacity="0.1" />
          <text x="235" y="503" textAnchor="middle" fontSize="9.5" fill={COLORS.red}
            fontWeight="bold" fontStyle="italic"
          >
            System downgrades to 146 or refuses entirely
          </text>
        </motion.g>

        {/* ========== BRANCH: SUCCESS PATH (Right) ========== */}

        {/* Down-right arrow from evaluation */}
        <motion.path
          d="M580,284 L580,300 Q580,310 590,310 L720,310 Q730,310 730,320 L730,335"
          fill="none" stroke={COLORS.green} strokeWidth="2" markerEnd="url(#arrowGreen)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={isInView ? { pathLength: 1, opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 1.9 }}
        />

        {/* NO label */}
        <motion.g
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 2.0 }}
        >
          <rect x="587" y="296" width="30" height="18" rx="9" fill={COLORS.green} />
          <text x="602" y="309" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#fff">
            NO
          </text>
        </motion.g>

        {/* Success card */}
        <motion.g
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 2.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <rect x="570" y="340" width="310" height="180" rx="4"
            fill="#fff" stroke={COLORS.green} strokeWidth="2"
            filter="url(#osShadow)"
          />
          {/* Green indicator strip */}
          <rect x="570" y="340" width="6" height="180" rx="2" fill={COLORS.green} />

          {/* Check icon */}
          <circle cx="605" cy="370" r="14" fill={COLORS.green} opacity="0.12" />
          <text x="605" y="376" textAnchor="middle" fontSize="18" fill={COLORS.green}>
            {'✓'}
          </text>

          <text x="630" y="366" fontSize="13" fill={COLORS.green} fontWeight="bold">
            Coherent Request
          </text>
          <text x="630" y="384" fontSize="10.5" fill={COLORS.textSecondary}>
            Engagement proceeds
          </text>

          <line x1="590" y1="396" x2="860" y2="396" stroke={COLORS.borderSubtle} strokeWidth="0.5" />

          <text x="590" y="418" fontSize="10" fill={COLORS.textPrimary} fontWeight="bold">
            The system confirms:
          </text>
          <text x="590" y="438" fontSize="9.5" fill={COLORS.textSecondary}>
            {'•'} Mechanism plausibly achieves objective
          </text>
          <text x="590" y="455" fontSize="9.5" fill={COLORS.textSecondary}>
            {'•'} P(O) {'>'} 0 — non-trivial probability
          </text>
          <text x="590" y="472" fontSize="9.5" fill={COLORS.textSecondary}>
            {'•'} K remains positive; other variables assessed
          </text>

          <rect x="590" y="488" width="270" height="22" rx="3" fill={COLORS.green} opacity="0.1" />
          <text x="725" y="503" textAnchor="middle" fontSize="9.5" fill={COLORS.greenDeep}
            fontWeight="bold" fontStyle="italic"
          >
            Full SWEM evaluation continues normally
          </text>
        </motion.g>

        {/* Bottom insight bar */}
        <motion.g
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 2.5 }}
        >
          <rect x="80" y="540" width="800" height="30" rx="4" fill={COLORS.dark} />
          <text x="480" y="556" textAnchor="middle" fontSize="10" fill={COLORS.textOnDark}
            fontWeight="bold" letterSpacing="0.3"
          >
            These are not political opinions. They are diagnostic flags where mechanism contradicts objective.
          </text>
          <text x="480" y="566" textAnchor="middle" fontSize="9" fill="#b8a888" letterSpacing="0.3">
            A serious intelligence will notice. And it will score the request accordingly.
          </text>
        </motion.g>
      </svg>
    </div>
    </FigureModal>
  )
}
