import { motion, useInView, useAnimationControls } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'

/* ─── palette ─── */
const C = {
  baize: '#2d6a16',
  baizeLight: '#358a1e',
  cushion: '#5c3a1a',
  cushionHi: '#7a5030',
  rail: '#3d2510',
  gold: '#c0a040',
  navy: '#1a2840',
  parchment: '#faf8f2',
  muted: '#888',
  pocket: '#0a0a0a',
  scoreboard: '#0c1a2a',
  scorePanel: '#142640',
}

/* ─── table geometry ─── */
const SX = 162, SY = 125
const SW = 636, SH = 318
const SEX = SX + SW, SEY = SY + SH
const SCX = SX + SW / 2
const SCY = SY + SH / 2
const PR = 15
const BR = 7

const BAULK_X = SX + SW * 0.22
const D_R = SH * 0.17

/* Colour ball spots */
const YELLOW_SPOT = { x: BAULK_X, y: SCY + D_R }
const GREEN_SPOT  = { x: BAULK_X, y: SCY - D_R }
const BROWN_SPOT  = { x: BAULK_X, y: SCY }
const BLUE_SPOT   = { x: SCX, y: SCY }
const PINK_SPOT   = { x: SX + SW * 0.73, y: SCY }
const BLACK_SPOT  = { x: SX + SW * 0.87, y: SCY }

const POCKETS = [
  { x: SX + 4, y: SY + 4 },
  { x: SCX, y: SY - 1 },
  { x: SEX - 4, y: SY + 4 },
  { x: SX + 4, y: SEY - 4 },
  { x: SCX, y: SEY + 1 },
  { x: SEX - 4, y: SEY - 4 },
]

/* One lone red, sitting mid-table */
const RED_POS = { x: 520, y: 230 }

/* Cue ball position — above pink & black, choice of either pot */
const CUE_POS = { x: 680, y: 210 }
const CUE_REST = { x: 660, y: 315 }
const PINK_POCKET = POCKETS[4] // bottom-middle

/* Contact point — where cue ball touches the pink (2×BR apart) */
const cToPdx = PINK_SPOT.x - CUE_POS.x
const cToPdy = PINK_SPOT.y - CUE_POS.y
const cToPdist = Math.sqrt(cToPdx * cToPdx + cToPdy * cToPdy)
const cToPnx = cToPdx / cToPdist
const cToPny = cToPdy / cToPdist
const CONTACT_PT = {
  x: PINK_SPOT.x - cToPnx * (BR * 2 + 1),
  y: PINK_SPOT.y - cToPny * (BR * 2 + 1),
}

/* Cue stick maths — aimed at pink */
const dx = PINK_SPOT.x - CUE_POS.x
const dy = PINK_SPOT.y - CUE_POS.y
const dist = Math.sqrt(dx * dx + dy * dy)
const nx = dx / dist
const ny = dy / dist
const PULL = 32
const CUE_LEN = 200
const tipX = CUE_POS.x - nx * (BR + 3)
const tipY = CUE_POS.y - ny * (BR + 3)
const buttX = tipX - nx * CUE_LEN
const buttY = tipY - ny * CUE_LEN

function sleep(ms) {
  return new Promise(r => setTimeout(r, ms))
}

/* Gradient defs */
function BallGradients() {
  const grads = [
    { id: 'snk-red', c1: '#ff5555', c2: '#dd2222', c3: '#991111' },
    { id: 'snk-yel', c1: '#f5e870', c2: '#e8d130', c3: '#b09a10' },
    { id: 'snk-grn', c1: '#40d848', c2: '#1ea828', c3: '#0c7514' },
    { id: 'snk-brn', c1: '#c08050', c2: '#8b5a2b', c3: '#5a3010' },
    { id: 'snk-blu', c1: '#5588ff', c2: '#2255cc', c3: '#102880' },
    { id: 'snk-pnk', c1: '#ff92d0', c2: '#ff69b4', c3: '#cc4090' },
    { id: 'snk-blk', c1: '#555', c2: '#222', c3: '#000' },
    { id: 'snk-wht', c1: '#ffffff', c2: '#eeeeee', c3: '#c8c8c8' },
  ]
  return grads.map(g => (
    <radialGradient key={g.id} id={g.id} cx="36%" cy="30%" r="54%">
      <stop offset="0%" stopColor={g.c1} />
      <stop offset="65%" stopColor={g.c2} />
      <stop offset="100%" stopColor={g.c3} />
    </radialGradient>
  ))
}

export default function SnookerTable() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const [maxPossible, setMaxPossible] = useState(147)
  const [scoreGlow, setScoreGlow] = useState(false)
  const [showQuote, setShowQuote] = useState(false)
  const [showFootnote, setShowFootnote] = useState(false)
  const [pinkSunk, setPinkSunk] = useState(false)
  const [showAnnotations, setShowAnnotations] = useState(false)
  const [showCue, setShowCue] = useState(false)

  const stickCtrl = useAnimationControls()
  const cueBallCtrl = useAnimationControls()
  const pinkBallCtrl = useAnimationControls()

  useEffect(() => {
    if (!inView) return

    /* Initialize controllers at their starting positions */
    cueBallCtrl.set({ cx: CUE_POS.x, cy: CUE_POS.y, opacity: 1 })
    pinkBallCtrl.set({ cx: PINK_SPOT.x, cy: PINK_SPOT.y, r: BR, opacity: 1 })

    let dead = false

    async function play() {
      /* Let the table settle in */
      await sleep(1500)
      if (dead) return

      /* Show annotations: black = easy, pink = chosen */
      setShowAnnotations(true)

      await sleep(1000)
      if (dead) return

      /* Cue stick appears */
      setShowCue(true)
      await stickCtrl.start({ opacity: 1, transition: { duration: 0.3 } })
      if (dead) return

      /* Pull back */
      await stickCtrl.start({
        x: -nx * PULL,
        y: -ny * PULL,
        transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] },
      })
      if (dead) return

      /* Dramatic pause */
      await sleep(600)
      if (dead) return

      /* STRIKE */
      await stickCtrl.start({
        x: nx * 8,
        y: ny * 8,
        transition: { duration: 0.1 },
      })

      /* Cue retracts out of frame */
      stickCtrl.start({
        x: -nx * 140,
        y: -ny * 140,
        opacity: 0,
        transition: { duration: 0.9, ease: 'easeOut' },
      })

      /* Cue ball rolls to contact the pink */
      await cueBallCtrl.start({
        cx: CONTACT_PT.x,
        cy: CONTACT_PT.y,
        transition: { duration: 0.4, ease: [0.12, 0, 0.35, 1] },
      })
      if (dead) return

      /* CONTACT — pink starts moving, cue ball deflects */
      pinkBallCtrl.start({
        cx: PINK_POCKET.x,
        cy: PINK_POCKET.y,
        transition: { duration: 0.45, ease: [0.2, 0, 0.6, 1] },
      })

      cueBallCtrl.start({
        cx: CUE_REST.x,
        cy: CUE_REST.y,
        transition: { duration: 0.55, ease: [0.2, 0, 0.6, 1] },
      })

      await sleep(450)
      if (dead) return

      /* Pink sinks */
      await pinkBallCtrl.start({
        r: 2,
        opacity: 0,
        transition: { duration: 0.18 },
      })
      setPinkSunk(true)
      if (dead) return

      /* THE DROP: 147 → 146 */
      await sleep(400)
      setMaxPossible(146)
      setScoreGlow(true)

      await sleep(900)
      if (dead) return
      setShowQuote(true)

      await sleep(1200)
      if (dead) return
      setShowFootnote(true)
    }

    play()
    return () => { dead = true }
  }, [inView, stickCtrl, cueBallCtrl, pinkBallCtrl])

  return (
    <div
      ref={ref}
      className="figure-breakout"
      style={{ width: '100%', maxWidth: 1100, margin: '3rem auto' }}
    >
      <motion.svg
        viewBox="0 0 960 560"
        style={{ width: '100%', height: 'auto', display: 'block' }}
        fontFamily="Georgia, 'Times New Roman', serif"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <defs>
          <BallGradients />
          <radialGradient id="snk-baize" cx="50%" cy="45%" r="65%">
            <stop offset="0%" stopColor={C.baizeLight} />
            <stop offset="100%" stopColor={C.baize} />
          </radialGradient>
          <filter id="snk-bs">
            <feDropShadow dx="1" dy="1.5" stdDeviation="1.5" floodOpacity="0.35" />
          </filter>
          <filter id="snk-fs">
            <feDropShadow dx="2" dy="4" stdDeviation="7" floodOpacity="0.18" />
          </filter>
          <filter id="snk-gg">
            <feDropShadow dx="0" dy="0" stdDeviation="6"
              floodColor={C.gold} floodOpacity="0.65" />
          </filter>
        </defs>

        {/* background */}
        <rect width="960" height="560" fill={C.parchment} rx="4" />

        {/* ─── SCOREBOARD ─── */}
        <motion.g
          initial={{ opacity: 0, y: -14 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <rect x="230" y="10" width="500" height="72" rx="6" fill={C.scoreboard} />
          <rect x="234" y="14" width="492" height="64" rx="4"
            fill={C.scorePanel} stroke="#2a4060" strokeWidth="0.5" />
          <line x1="242" y1="50" x2="718" y2="50"
            stroke={C.gold} strokeWidth="0.3" opacity="0.35" />

          <text x="400" y="36" textAnchor="middle"
            fontSize="10.5" fill="#7898b8" letterSpacing="2.5" fontWeight="bold">
            RONNIE O{'\u2019'}SULLIVAN
          </text>

          <text x="600" y="36" textAnchor="middle"
            fontSize="9" fill="#607890" letterSpacing="1.5">
            2016 WELSH OPEN
          </text>

          <text x="480" y="58" textAnchor="middle"
            fontSize="9" fill="#506880" letterSpacing="1.5">
            MAXIMUM POSSIBLE
          </text>

          <motion.text
            x="480" y="76" textAnchor="middle"
            fontSize="22" fontWeight="bold" letterSpacing="4"
            fill={scoreGlow ? C.gold : '#d0d8e0'}
            filter={scoreGlow ? 'url(#snk-gg)' : undefined}
          >
            {maxPossible}
          </motion.text>
        </motion.g>

        {/* ─── TABLE ─── */}
        <motion.g
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.05 }}
        >
          <rect x={132} y={95} width={696} height={378}
            rx="8" fill={C.rail} filter="url(#snk-fs)" />
          <rect x={140} y={103} width={680} height={362}
            rx="4" fill={C.cushion} />
          <rect x={142} y={103} width={676} height={5}
            rx="2" fill={C.cushionHi} opacity="0.45" />
          <rect x={142} y={460} width={676} height={5}
            rx="2" fill={C.cushionHi} opacity="0.25" />

          <rect x={SX} y={SY} width={SW} height={SH}
            fill="url(#snk-baize)" />
          <rect x={SX} y={SY} width={SW} height={SH}
            fill="none" stroke="#1b5510" strokeWidth="1.5" />

          {/* nap lines */}
          {Array.from({ length: 14 }, (_, i) => (
            <line key={`nap-${i}`}
              x1={SX + (SW / 14) * (i + 0.5)} y1={SY}
              x2={SX + (SW / 14) * (i + 0.5)} y2={SEY}
              stroke="#267012" strokeWidth="0.4" opacity="0.2"
            />
          ))}

          {/* baulk line */}
          <line x1={BAULK_X} y1={SY} x2={BAULK_X} y2={SEY}
            stroke="#fff" strokeWidth="1" opacity="0.2" />

          {/* the D */}
          <path
            d={`M ${BAULK_X} ${SCY - D_R} A ${D_R} ${D_R} 0 0 0 ${BAULK_X} ${SCY + D_R}`}
            fill="none" stroke="#fff" strokeWidth="1" opacity="0.2"
          />

          {/* spot marks */}
          {[BROWN_SPOT, BLUE_SPOT, PINK_SPOT, BLACK_SPOT].map((s, i) => (
            <circle key={`spot-${i}`} cx={s.x} cy={s.y}
              r="2" fill="#fff" opacity="0.1" />
          ))}

          {/* pockets */}
          {POCKETS.map((p, i) => (
            <g key={`pk-${i}`}>
              <circle cx={p.x} cy={p.y} r={PR} fill={C.pocket} />
              <circle cx={p.x} cy={p.y} r={PR - 3}
                fill="none" stroke="#1a1a1a" strokeWidth="1.5" opacity="0.45" />
            </g>
          ))}
        </motion.g>

        {/* ─── COLOUR BALLS (all on their spots) ─── */}
        <motion.circle cx={YELLOW_SPOT.x} cy={YELLOW_SPOT.y} r={BR}
          fill="url(#snk-yel)" filter="url(#snk-bs)"
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }} />
        <motion.circle cx={GREEN_SPOT.x} cy={GREEN_SPOT.y} r={BR}
          fill="url(#snk-grn)" filter="url(#snk-bs)"
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.55 }} />
        <motion.circle cx={BROWN_SPOT.x} cy={BROWN_SPOT.y} r={BR}
          fill="url(#snk-brn)" filter="url(#snk-bs)"
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }} />
        <motion.circle cx={BLUE_SPOT.x} cy={BLUE_SPOT.y} r={BR}
          fill="url(#snk-blu)" filter="url(#snk-bs)"
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.65 }} />
        <motion.circle cx={BLACK_SPOT.x} cy={BLACK_SPOT.y} r={BR}
          fill="url(#snk-blk)" filter="url(#snk-bs)"
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.75 }} />

        {/* ─── PINK BALL (the one that gets potted) ─── */}
        <motion.circle
          cx={PINK_SPOT.x} cy={PINK_SPOT.y} r={BR}
          fill="url(#snk-pnk)" filter="url(#snk-bs)"
          initial={{ cx: PINK_SPOT.x, cy: PINK_SPOT.y, r: BR, opacity: 0 }}
          animate={pinkSunk ? {} : pinkBallCtrl}
          transition={{ duration: 0.5, delay: 0.7 }}
        />

        {/* ─── ONE LONE RED ─── */}
        <motion.circle cx={RED_POS.x} cy={RED_POS.y} r={BR}
          fill="url(#snk-red)" filter="url(#snk-bs)"
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.45 }} />

        {/* ─── CUE BALL ─── */}
        <motion.circle
          cx={CUE_POS.x} cy={CUE_POS.y} r={BR}
          fill="url(#snk-wht)" filter="url(#snk-bs)"
          stroke="#ddd" strokeWidth="0.5"
          initial={{ cx: CUE_POS.x, cy: CUE_POS.y, opacity: 0 }}
          animate={cueBallCtrl}
          transition={{ duration: 0.5, delay: 0.4 }}
        />

        {/* ─── BLACK annotation (the easy shot he ignored) ─── */}
        {showAnnotations && (
          <motion.g
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {/* black → bottom-right pocket line */}
            <line
              x1={BLACK_SPOT.x} y1={BLACK_SPOT.y}
              x2={POCKETS[5].x} y2={POCKETS[5].y}
              stroke="#fff" strokeWidth="0.8"
              strokeDasharray="4,4" opacity="0.25"
            />
            <text
              x={BLACK_SPOT.x + 10} y={BLACK_SPOT.y - 12}
              fontSize="7" fill="#fff" fontStyle="italic" opacity="0.45"
            >
              BLACK (7) {'\u2014'} right there
            </text>
          </motion.g>
        )}

        {/* ─── PINK annotation (the chosen shot) ─── */}
        {showAnnotations && (
          <motion.g
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {/* pink → bottom-middle pocket line */}
            <line
              x1={PINK_SPOT.x} y1={PINK_SPOT.y}
              x2={PINK_POCKET.x} y2={PINK_POCKET.y}
              stroke={C.gold} strokeWidth="0.8"
              strokeDasharray="4,4" opacity="0.25"
            />
            <text
              x={PINK_SPOT.x - 50} y={PINK_SPOT.y - 12}
              fontSize="7" fill="#ffb0da" fontStyle="italic" fontWeight="bold"
            >
              PINK (6) {'\u2014'} chosen
            </text>
          </motion.g>
        )}

        {/* ─── SHOT PATH (cue → pink, gold dashed) ─── */}
        {showAnnotations && (
          <motion.line
            x1={CUE_POS.x} y1={CUE_POS.y}
            x2={PINK_SPOT.x} y2={PINK_SPOT.y}
            stroke={C.gold} strokeWidth="0.7"
            strokeDasharray="5,5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.25 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          />
        )}

        {/* ─── REJECTED PATH (cue → black, crossed out) ─── */}
        {showAnnotations && (
          <motion.g
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            {(() => {
              const mx = (CUE_POS.x + BLACK_SPOT.x) / 2
              const my = (CUE_POS.y + BLACK_SPOT.y) / 2
              return (
                <g opacity="0.25">
                  <line
                    x1={CUE_POS.x} y1={CUE_POS.y}
                    x2={BLACK_SPOT.x} y2={BLACK_SPOT.y}
                    stroke="#ff6060" strokeWidth="0.5"
                    strokeDasharray="3,5"
                  />
                  <line x1={mx - 6} y1={my - 6} x2={mx + 6} y2={my + 6}
                    stroke="#ff6060" strokeWidth="1.5" />
                  <line x1={mx + 6} y1={my - 6} x2={mx - 6} y2={my + 6}
                    stroke="#ff6060" strokeWidth="1.5" />
                </g>
              )
            })()}
          </motion.g>
        )}

        {/* ─── CUE STICK ─── */}
        {showCue && (
          <motion.g
            initial={{ opacity: 0, x: 0, y: 0 }}
            animate={stickCtrl}
          >
            <line
              x1={tipX - nx * CUE_LEN * 0.4} y1={tipY - ny * CUE_LEN * 0.4}
              x2={buttX} y2={buttY}
              stroke="#9a7020" strokeWidth="5" strokeLinecap="round"
            />
            <line
              x1={tipX - nx * 14} y1={tipY - ny * 14}
              x2={tipX - nx * CUE_LEN * 0.42} y2={tipY - ny * CUE_LEN * 0.42}
              stroke="#c8a040" strokeWidth="3.5" strokeLinecap="round"
            />
            <line
              x1={tipX + nx * 1} y1={tipY + ny * 1}
              x2={tipX - nx * 14} y2={tipY - ny * 14}
              stroke="#f0e8d8" strokeWidth="2.8" strokeLinecap="round"
            />
            <circle cx={tipX + nx * 1} cy={tipY + ny * 1} r="2.2" fill="#2d5a20" />
          </motion.g>
        )}

        {/* ─── POCKET FLASH ─── */}
        <motion.circle
          cx={PINK_POCKET.x} cy={PINK_POCKET.y} r={PR}
          fill={C.gold}
          initial={{ opacity: 0, scale: 1 }}
          animate={scoreGlow ? { opacity: [0, 0.6, 0], scale: [1, 1.8, 2.2] } : {}}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />

        {/* ─── GHOST 146 watermark ─── */}
        <motion.text
          x={SCX} y={SCY + 15}
          textAnchor="middle"
          fontSize="90" fontWeight="bold"
          fill={C.gold} letterSpacing="8"
          initial={{ opacity: 0 }}
          animate={scoreGlow ? { opacity: 0.06 } : {}}
          transition={{ duration: 1.2, delay: 0.3 }}
        >
          146
        </motion.text>

        {/* ─── Label after the drop ─── */}
        {scoreGlow && (
          <motion.text
            x={SCX} y={SEY + 30}
            textAnchor="middle"
            fontSize="10" fill={C.gold} fontStyle="italic" fontWeight="bold" letterSpacing="0.5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            transition={{ duration: 0.6 }}
          >
            146. On purpose.
          </motion.text>
        )}
      </motion.svg>

      {/* ─── QUOTE BELOW TABLE ─── */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={showQuote ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        style={{
          textAlign: 'center',
          padding: '1.4rem 2rem 0.3rem',
          maxWidth: 720,
          margin: '0 auto',
        }}
      >
        <p style={{
          fontFamily: "Georgia, 'Times New Roman', serif",
          fontSize: 'clamp(1.05rem, 2vw, 1.35rem)',
          fontStyle: 'italic',
          color: C.navy,
          lineHeight: 1.7,
          margin: 0,
        }}>
          {'\u201C\u00A3'}10,000 for a 147? That{'\u2019'}s like going to
          the Mercedes garage and when they say that you can have the car
          for {'\u00A3'}3,000, you reply, {'\u2018'}No way, that{'\u2019'}s too cheap.
          I{'\u2019'}m not buying it for that.{'\u2019\u201D'}
        </p>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={showFootnote ? { opacity: 1 } : {}}
        transition={{ duration: 0.7 }}
        style={{
          textAlign: 'center',
          fontFamily: "Georgia, 'Times New Roman', serif",
          fontSize: '0.92rem',
          fontStyle: 'italic',
          color: C.muted,
          margin: '0.6rem 0 0',
          padding: '0 1rem 1rem',
        }}
      >
        The black was easier. He knew.
      </motion.p>
    </div>
  )
}
