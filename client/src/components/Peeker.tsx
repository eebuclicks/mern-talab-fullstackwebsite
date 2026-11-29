import { useEffect, useRef } from 'react'
import { motion, useAnimate, useSpring } from 'motion/react'
import { useBreaksStore } from '@/store/useBreaksStore'

const SKIN = '#c98b5e'
const SKIN_DARK = '#a86d45'
const INK = '#2b1810'
// y = 0 is the top bar's bottom border. The head lives above it; fingers,
// sutta and chai hang over the edge below it.
const VIEW = { x: 0, y: -56, w: 320, h: 96 }
const EYE_Y = -24
/** Share of the drawing that hangs below the line (used to align it to the border) */
export const PEEKER_BELOW = (VIEW.y + VIEW.h) / VIEW.h

// A chaiwala peeking over the top bar's edge at the page below, Kilroy-style:
// sutta in one hand, cutting chai in the other. Eyes follow the cursor;
// he lifts both when someone calls a break.
export function Peeker() {
  const svgRef = useRef<SVGSVGElement>(null)
  const px = useSpring(0, { stiffness: 260, damping: 24 })
  const py = useSpring(2.5, { stiffness: 260, damping: 24 })
  const [left, animateLeft] = useAnimate()
  const [right, animateRight] = useAnimate()
  const called = useBreaksStore((s) => s.today.breaks)
  const firstRender = useRef(true)

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const r = svgRef.current?.getBoundingClientRect()
      if (!r) return
      const dx = e.clientX - (r.left + r.width / 2)
      const dy = e.clientY - (r.top + (r.height * (EYE_Y - VIEW.y)) / VIEW.h)
      const len = Math.hypot(dx, dy) || 1
      const reach = Math.min(1, len / 220) * 3
      px.set((dx / len) * reach)
      // He is looking down at the page, so never let the eyes roll far up
      py.set(Math.max(0.5, (dy / len) * reach))
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [px, py])

  // Cheers when a new break gets called
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    animateRight(right.current, { y: [0, -6, 0], rotate: [0, -10, 0] }, { duration: 0.6, ease: 'easeInOut' })
    animateLeft(left.current, { y: [0, -4, 0], rotate: [0, 8, 0] }, { duration: 0.6, ease: 'easeInOut' })
  }, [called, animateLeft, animateRight, left, right])

  return (
    <svg ref={svgRef} viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`} className="h-auto w-full" overflow="visible" aria-hidden>
      <defs>
        {/* Everything of the head below the edge is hidden behind it */}
        <clipPath id="peeker-above">
          <rect x="0" y={VIEW.y} width={VIEW.w} height={-VIEW.y} />
        </clipPath>
        <clipPath id="peeker-glass">
          <path d="M210 10 H236 L232.5 40 Q232 42 229.5 42 H216.5 Q214 42 213.5 40 Z" />
        </clipPath>
      </defs>

      {/* Head rising over the edge, tilted down to watch the page */}
      <g clipPath="url(#peeker-above)">
        <motion.g animate={{ y: [0, -1.5, 0] }} transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}>
          <circle cx="119" cy="-16" r="8" fill={SKIN} />
          <circle cx="201" cy="-16" r="8" fill={SKIN} />
          <ellipse cx="160" cy="-12" rx="42" ry="38" fill={SKIN} />
          <path d="M118 -24 Q116 -52 160 -52 Q204 -52 202 -24 Q190 -40 160 -40 Q130 -40 118 -24 Z" fill={INK} />

          <path d="M136 -33 Q145 -37.5 153 -34 M167 -34 Q175 -37.5 184 -33" stroke={INK} strokeWidth="3.2" strokeLinecap="round" fill="none" />

          <motion.g
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            animate={{ scaleY: [1, 1, 0.1, 1] }}
            transition={{ duration: 4.5, times: [0, 0.94, 0.97, 1], repeat: Infinity }}
          >
            <ellipse cx="145" cy={EYE_Y} rx="7.5" ry="6" fill="#fffdf8" />
            <ellipse cx="175" cy={EYE_Y} rx="7.5" ry="6" fill="#fffdf8" />
            <motion.g style={{ x: px, y: py }}>
              <circle cx="145" cy={EYE_Y} r="3.4" fill={INK} />
              <circle cx="175" cy={EYE_Y} r="3.4" fill={INK} />
              <circle cx="146.2" cy={EYE_Y - 1.2} r="1" fill="#fffdf8" />
              <circle cx="176.2" cy={EYE_Y - 1.2} r="1" fill="#fffdf8" />
            </motion.g>
          </motion.g>

          <ellipse cx="133" cy="-14" rx="5.5" ry="3" fill="#e07a5f" opacity="0.25" />
          <ellipse cx="187" cy="-14" rx="5.5" ry="3" fill="#e07a5f" opacity="0.25" />
          <path
            d="M160 51 C153 45 141 45 134 51 C130 54 126 53 125 49 C125 57 134 60 143 58 C150 56 156 55 160 55 C164 55 170 56 177 58 C186 60 195 57 195 49 C194 53 190 54 186 51 C179 45 167 45 160 51 Z"
            transform="translate(160 -6) scale(0.75) translate(-160 -53)"
            fill={INK}
          />
        </motion.g>
      </g>

      {/* Nose resting on the edge, the one Kilroy detail that crosses the line */}
      <path d="M160 -18 Q154 -6 158 1 Q162 4 166 0" fill={SKIN} stroke={SKIN_DARK} strokeWidth="2" strokeLinecap="round" />

      {/* Left hand over the edge, a lit sutta between the fingers */}
      <g ref={left} style={{ transformBox: 'fill-box', transformOrigin: '50% 0%' }}>
        <g transform="translate(92 10) rotate(150)">
          <rect x="0" y="-3.2" width="40" height="6.4" rx="2.5" fill="#fffaf2" stroke={INK} strokeWidth="1.1" />
          <rect x="0" y="-3.2" width="10" height="6.4" rx="2" fill="#d9a05b" stroke={INK} strokeWidth="1.1" />
          <rect x="35" y="-3.2" width="3.5" height="6.4" fill="#7d736c" />
          {/* Glowing ember with a soft halo so it reads at small sizes */}
          <motion.circle
            cx="40"
            cy="0"
            r="6"
            fill="#ff6b2c"
            animate={{ opacity: [0.15, 0.4, 0.15], scale: [0.9, 1.15, 0.9] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
          <motion.rect
            x="37.5"
            y="-3.2"
            width="3.5"
            height="6.4"
            rx="1.2"
            fill="#ff5a1f"
            animate={{ opacity: [0.75, 1, 0.75] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
        </g>
        <ellipse cx="96" cy="-4" rx="17" ry="7" fill={SKIN} stroke={SKIN_DARK} strokeWidth="1.5" />
        {[84, 92, 100, 108].map((x) => (
          <rect key={x} x={x - 3.5} y="-4" width="7" height="15" rx="3.5" fill={SKIN} stroke={SKIN_DARK} strokeWidth="1.5" />
        ))}
        {/* Offset lives on a plain <g>: Motion's y would overwrite a transform attribute */}
        <g transform="translate(57 26)">
          {[0, 1, 2].map((i) => (
            <motion.path
              key={i}
              d="M0 0 C -4 -7, 4 -14, 0 -21 C -4 -28, 4 -34, 0 -41"
              fill="none"
              stroke="#4a3b30"
              strokeOpacity="0.7"
              strokeWidth="2.4"
              strokeLinecap="round"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0], y: [2, -10], x: [0, i % 2 ? 3 : -3] }}
              transition={{ duration: 2.8, repeat: Infinity, delay: i * 0.9, ease: 'easeOut' }}
            />
          ))}
        </g>
      </g>

      {/* Right hand over the edge, holding a cutting chai */}
      <g ref={right} style={{ transformBox: 'fill-box', transformOrigin: '50% 0%' }}>
        <path d="M210 10 H236 L232.5 40 Q232 42 229.5 42 H216.5 Q214 42 213.5 40 Z" fill="#fffdf8" fillOpacity="0.8" />
        <g clipPath="url(#peeker-glass)">
          <motion.path
            d="M190 20 Q196 18 202 20 T214 20 T226 20 T238 20 T250 20 T262 20 V50 H190 Z"
            fill="#c58f5a"
            animate={{ x: [0, -12] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
          />
        </g>
        <path d="M210 10 H236 L232.5 40 Q232 42 229.5 42 H216.5 Q214 42 213.5 40 Z" fill="none" stroke={INK} strokeWidth="1.2" />
        <ellipse cx="224" cy="-4" rx="17" ry="7" fill={SKIN} stroke={SKIN_DARK} strokeWidth="1.5" />
        {[212, 220, 228, 236].map((x) => (
          <rect key={x} x={x - 3.5} y="-4" width="7" height="15" rx="3.5" fill={SKIN} stroke={SKIN_DARK} strokeWidth="1.5" />
        ))}
      </g>
    </svg>
  )
}
