import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'

const SECTION_GEARS = [
  { id: 'hero', gear: 'N', label: 'IDLE' },
  { id: 'about', gear: '1', label: 'ABOUT' },
  { id: 'projects', gear: '2', label: 'BUILD' },
  { id: 'achievements', gear: '3', label: 'WINS' },
  { id: 'experience', gear: '4', label: 'STACK' },
  { id: 'contact', gear: '5', label: 'PING' },
]

/**
 * Floating XSR 155-inspired round instrument cluster.
 * Shows live gear based on active section + scroll-driven RPM arc.
 */
export default function BikeHud() {
  const [activeGear, setActiveGear] = useState(SECTION_GEARS[0])
  const [revving, setRevving] = useState(false)
  const { scrollYProgress } = useScroll()

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 24,
  })

  // Map scroll progress (0..1) to needle rotation (-125deg .. +125deg)
  const needleAngle = useTransform(smoothProgress, [0, 1], [-125, 125])

  useEffect(() => {
    const elements = SECTION_GEARS.map((g) =>
      document.getElementById(g.id),
    ).filter(Boolean)

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible.length > 0) {
          const match = SECTION_GEARS.find((g) => g.id === visible[0].target.id)
          if (match) setActiveGear(match)
        }
      },
      { rootMargin: '-30% 0px -50% 0px', threshold: [0.1, 0.3, 0.5] },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const handleRev = () => {
    if (revving) return
    setRevving(true)
    setTimeout(() => setRevving(false), 650)
  }

  return (
    <motion.button
      type="button"
      onClick={handleRev}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      title="XSR-155 Cluster · Click to rev"
      aria-label={`Current gear ${activeGear.gear}, ${activeGear.label}. Click to rev.`}
      className="fixed bottom-5 right-5 z-40 hidden sm:flex items-center gap-3 rounded-full bg-charcoal text-canvas pl-2.5 pr-4 py-2 shadow-lg border border-white/10 cursor-pointer"
    >
      {/* Round Tachometer Dial */}
      <div className="relative w-11 h-11 rounded-full bg-[#1d1f22] border border-white/15 flex items-center justify-center">
        <svg className="w-10 h-10" viewBox="0 0 40 40">
          {/* Outer tick arc */}
          <circle
            cx="20"
            cy="20"
            r="16"
            fill="none"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="2.5"
            strokeDasharray="72 100"
            strokeDashoffset="-14"
            transform="rotate(135 20 20)"
          />
          {/* Redline zone */}
          <circle
            cx="20"
            cy="20"
            r="16"
            fill="none"
            stroke="#c93b2b"
            strokeWidth="2.5"
            strokeDasharray="18 100"
            transform="rotate(15 20 20)"
          />
        </svg>

        {/* Animated Needle */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          style={{ rotate: revving ? 125 : needleAngle }}
          animate={revving ? { rotate: 125 } : undefined}
          transition={{ type: 'spring', stiffness: 260, damping: 16 }}
        >
          <div className="w-0.5 h-4 bg-heritage-red rounded-full -translate-y-1.5 origin-bottom" />
        </motion.div>

        {/* Center cap */}
        <span className="absolute w-2 h-2 rounded-full bg-canvas border border-charcoal" />
      </div>

      {/* Gear & Section Readout */}
      <div className="text-left leading-tight">
        <div className="flex items-center gap-1.5">
          <span className="font-mono text-[10px] uppercase tracking-widest text-steel">
            GEAR
          </span>
          <motion.span
            key={activeGear.gear}
            initial={{ y: -6, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="font-mono text-xs font-bold text-tach-amber"
          >
            {activeGear.gear}
          </motion.span>
        </div>
        <p className="font-mono text-[11px] font-medium tracking-wider text-canvas">
          {activeGear.label}
        </p>
      </div>
    </motion.button>
  )
}
