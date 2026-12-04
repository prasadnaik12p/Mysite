import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

/**
 * Scroll-linked horizontal roadline with a minimalist XSR silhouette
 * that glides across the track as the user scrolls past.
 */
export default function BikeRoadDivider({ label = 'XSR · HERITAGE' }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const bikeX = useTransform(scrollYProgress, [0, 1], ['0%', '88%'])
  const wheelRotate = useTransform(scrollYProgress, [0, 1], [0, 720])

  return (
    <div ref={ref} className="relative py-6 overflow-hidden select-none">
      <div className="flex items-center justify-between mb-2">
        <span className="font-mono text-[10px] uppercase tracking-widest text-steel">
          {label}
        </span>
        <span className="h-0.5 w-12 heritage-stripe rounded-full" />
      </div>

      {/* Road track */}
      <div className="relative h-8 flex items-center">
        <div className="w-full h-px bg-hairline relative">
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                'repeating-linear-gradient(90deg, #8a867e 0 8px, transparent 8px 18px)',
              height: '1px',
            }}
          />
        </div>

        {/* Gliding minimalist café-racer silhouette */}
        <motion.div
          style={{ left: bikeX }}
          className="absolute top-1/2 -translate-y-1/2 flex items-center"
        >
          <svg
            width="44"
            height="24"
            viewBox="0 0 44 24"
            fill="none"
            className="text-charcoal"
            aria-hidden="true"
          >
            {/* Rear wheel */}
            <motion.g
              style={{ rotate: wheelRotate, transformOrigin: '9px 17px' }}
            >
              <circle
                cx="9"
                cy="17"
                r="5.5"
                stroke="currentColor"
                strokeWidth="1.7"
              />
              <line
                x1="9"
                y1="11.5"
                x2="9"
                y2="22.5"
                stroke="currentColor"
                strokeWidth="0.9"
              />
              <line
                x1="3.5"
                y1="17"
                x2="14.5"
                y2="17"
                stroke="currentColor"
                strokeWidth="0.9"
              />
            </motion.g>

            {/* Front wheel */}
            <motion.g
              style={{ rotate: wheelRotate, transformOrigin: '35px 17px' }}
            >
              <circle
                cx="35"
                cy="17"
                r="5.5"
                stroke="currentColor"
                strokeWidth="1.7"
              />
              <line
                x1="35"
                y1="11.5"
                x2="35"
                y2="22.5"
                stroke="currentColor"
                strokeWidth="0.9"
              />
              <line
                x1="29.5"
                y1="17"
                x2="40.5"
                y2="17"
                stroke="currentColor"
                strokeWidth="0.9"
              />
            </motion.g>

            {/* Frame, teardrop tank & flat tracker seat */}
            <path
              d="M9 17 L16 11 L25 11 L35 17 M16 11 L11 9.5 M25 11 L28 7 L31 7.5"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Heritage red tank stripe */}
            <path
              d="M19 10.2 L25.5 10.2"
              stroke="#c93b2b"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Round headlight */}
            <circle cx="32.5" cy="9" r="1.4" fill="#b87a28" />
          </svg>
        </motion.div>
      </div>
    </div>
  )
}
