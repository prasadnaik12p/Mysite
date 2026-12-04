import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { EASE_MECHANICAL } from './MotionPrimitives'

/**
 * Large 3D-perspective cinematic intro:
 * 1. XSR 155 rides in along a 3D perspective road with exhaust puffs & headlight beam
 * 2. Bike dips on front suspension, rider dismounts & walks to the porch
 * 3. House door swings open in 3D, warm light spills out, and camera zooms into the site
 */
export default function IntroSequence({ onComplete }) {
  const [stage, setStage] = useState('ride') // 'ride' | 'dismount' | 'door' | 'done'

  useEffect(() => {
    const t1 = setTimeout(() => setStage('dismount'), 1900)
    const t2 = setTimeout(() => setStage('door'), 3100)
    const t3 = setTimeout(() => {
      setStage('done')
      onComplete?.()
    }, 4500)

    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
    }
  }, [onComplete])

  const handleSkip = () => {
    setStage('done')
    onComplete?.()
  }

  return (
    <AnimatePresence>
      {stage !== 'done' && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.18 }}
          transition={{ duration: 0.75, ease: EASE_MECHANICAL }}
          className="fixed inset-0 z-[100] bg-[#07080a] text-charcoal flex flex-col items-center justify-center overflow-hidden px-4"
        >
          {/* Skip button */}
          <button
            type="button"
            onClick={handleSkip}
            className="absolute top-6 right-6 z-20 font-mono text-xs uppercase tracking-widest text-steel hover:text-charcoal border border-hairline px-4 py-2 rounded-full bg-surface/80 cursor-pointer transition-colors"
          >
            Skip Intro →
          </button>

          {/* Stage caption */}
          <motion.p
            key={stage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-mono text-xs sm:text-sm uppercase tracking-[0.28em] text-tach-amber mb-6"
          >
            {stage === 'ride' && '01 // ARRIVING HOME · XSR 155'}
            {stage === 'dismount' && '02 // KICKSTAND DOWN · STEPPING OFF'}
            {stage === 'door' && '03 // OPENING THE DOOR'}
          </motion.p>

          {/* Large 3D Perspective Stage */}
          <motion.div
            animate={
              stage === 'door'
                ? { scale: 1.08, rotateY: -3 }
                : { scale: 1, rotateY: 0 }
            }
            transition={{ duration: 1.1, ease: EASE_MECHANICAL }}
            className="relative w-full max-w-5xl h-[380px] sm:h-[460px] rounded-3xl border border-hairline bg-gradient-to-b from-[#0e1015] via-[#0b0c10] to-[#07080a] overflow-hidden shadow-2xl"
            style={{ perspective: 1200, transformStyle: 'preserve-3d' }}
          >
            {/* Ambient 3D night glow */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 80% 45%, rgba(217, 155, 56, 0.22), transparent 50%), radial-gradient(circle at 20% 20%, rgba(224, 67, 50, 0.08), transparent 40%)',
              }}
            />

            {/* 3D Tilted Road Floor */}
            <div
              className="absolute -bottom-10 left-[-10%] right-[-10%] h-44 bg-gradient-to-b from-[#171920] to-[#0d0e12] border-t border-hairline"
              style={{
                transform: 'rotateX(58deg)',
                transformOrigin: 'bottom center',
              }}
            >
              <motion.div
                animate={{ x: stage === 'ride' ? [-80, 0] : 0 }}
                transition={{ duration: 0.6, repeat: stage === 'ride' ? 3 : 0, ease: 'linear' }}
                className="w-[140%] h-1 mt-16 opacity-45"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(90deg, #8a867e 0 28px, transparent 28px 56px)',
                }}
              />
            </div>

            {/* 3D House Porch & Swinging Door */}
            <div
              className="absolute bottom-20 right-8 sm:right-16 w-40 sm:w-48 h-56 sm:h-64 bg-[#171920] border border-hairline border-b-0 rounded-t-xl flex items-end justify-center shadow-2xl"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Porch light */}
              <div className="absolute top-3 w-10 h-1.5 rounded-full bg-tach-amber/70 blur-[1px]" />

              {/* Warm interior light spilling out */}
              <motion.div
                animate={{ opacity: stage === 'door' ? 1 : 0.1 }}
                transition={{ duration: 0.7 }}
                className="w-24 sm:w-28 h-40 sm:h-44 rounded-t-lg bg-gradient-to-t from-tach-amber/70 via-heritage-red/30 to-amber-100/40 blur-[2px]"
              />

              {/* 3D Swinging Door */}
              <motion.div
                animate={{
                  rotateY: stage === 'door' ? -112 : 0,
                }}
                transition={{ duration: 1.0, ease: EASE_MECHANICAL }}
                style={{
                  transformOrigin: 'left center',
                  transformStyle: 'preserve-3d',
                }}
                className="absolute bottom-0 w-24 sm:w-28 h-40 sm:h-44 rounded-t-lg bg-[#22252e] border border-[#3a3f4d] flex items-center justify-end pr-3 shadow-2xl"
              >
                <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-sm border border-tach-amber/50 bg-canvas/90 px-2 py-1.5 text-center font-display text-[11px] font-bold leading-tight text-tach-amber shadow-md sm:text-xs">
                  Prasad&apos;s
                  <br />
                  Portfolio
                </span>
                <span className="w-2 h-4 rounded-full bg-tach-amber shadow-sm" />
              </motion.div>
            </div>

            {/* Large XSR 155 + Rider */}
            <motion.div
              initial={{ x: -300 }}
              animate={{
                x: stage === 'ride' ? 120 : 120,
                rotateZ: stage === 'ride' ? [0, -1.5, 1.5, 0] : 0,
              }}
              transition={{
                x: { duration: 1.75, ease: [0.16, 1, 0.3, 1] },
                rotateZ: { duration: 0.45, delay: 1.45 },
              }}
              className="absolute bottom-20 left-0 flex items-end"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Exhaust smoke puffs while riding */}
              {stage === 'ride' &&
                [0, 1, 2].map((puff) => (
                  <motion.span
                    key={puff}
                    initial={{ x: 10, y: -12, opacity: 0.5, scale: 0.5 }}
                    animate={{ x: -55 - puff * 18, y: -28, opacity: 0, scale: 1.8 }}
                    transition={{
                      duration: 0.8,
                      delay: puff * 0.25,
                      repeat: 2,
                      ease: 'easeOut',
                    }}
                    className="absolute left-0 bottom-2 w-4 h-4 rounded-full bg-steel/40 blur-[2px]"
                  />
                ))}

              {/* Volumetric Headlight Cone */}
              <motion.div
                animate={{
                  opacity: stage === 'ride' ? 0.65 : 0.15,
                }}
                transition={{ duration: 0.5 }}
                className="absolute left-[235px] bottom-[58px] w-80 h-28 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(217,155,56,0.5), transparent)',
                  clipPath: 'polygon(0 40%, 100% 0, 100% 100%, 0 60%)',
                }}
              />

              {/* Large XSR 155 SVG */}
              <svg
                width="260"
                height="144"
                viewBox="0 0 130 72"
                fill="none"
                className="h-auto w-[min(260px,64vw)] text-charcoal drop-shadow-xl"
                aria-hidden="true"
              >
                <motion.g
                  animate={{ rotate: stage === 'ride' ? 900 : 900 }}
                  transition={{ duration: 1.75, ease: [0.16, 1, 0.3, 1] }}
                  style={{ transformOrigin: '26px 52px' }}
                >
                  <circle
                    cx="26"
                    cy="52"
                    r="16"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <line
                    x1="26"
                    y1="36"
                    x2="26"
                    y2="68"
                    stroke="#6e737d"
                    strokeWidth="1.5"
                  />
                  <line
                    x1="10"
                    y1="52"
                    x2="42"
                    y2="52"
                    stroke="#6e737d"
                    strokeWidth="1.5"
                  />
                </motion.g>

                <motion.g
                  animate={{ rotate: stage === 'ride' ? 900 : 900 }}
                  transition={{ duration: 1.75, ease: [0.16, 1, 0.3, 1] }}
                  style={{ transformOrigin: '102px 52px' }}
                >
                  <circle
                    cx="102"
                    cy="52"
                    r="16"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <line
                    x1="102"
                    y1="36"
                    x2="102"
                    y2="68"
                    stroke="#6e737d"
                    strokeWidth="1.5"
                  />
                  <line
                    x1="86"
                    y1="52"
                    x2="118"
                    y2="52"
                    stroke="#6e737d"
                    strokeWidth="1.5"
                  />
                </motion.g>

                <path
                  d="M26 52 L48 34 L76 34 L102 52 M48 34 L34 29 M76 34 L84 22 L94 24"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M54 31 L76 31"
                  stroke="#e04332"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
                <circle cx="96" cy="27" r="4" fill="#d99b38" />
              </svg>

              {/* Rider silhouette */}
              <motion.div
                initial={{ x: -153, y: -48, opacity: 1 }}
                animate={
                  stage === 'ride'
                    ? { x: -153, y: -48, opacity: 1 }
                    : stage === 'dismount'
                      ? { x: 30, y: 0, opacity: 1 }
                      : { x: 210, y: 0, opacity: 0 }
                }
                transition={{ duration: 1.0, ease: EASE_MECHANICAL }}
                className="relative"
                aria-hidden="true"
              >
                <svg
                  width="52"
                  height="100"
                  viewBox="0 0 28 54"
                  className="h-auto w-[min(52px,13vw)]"
                  fill="none"
                >
                  <circle cx="14" cy="9" r="7" fill="#f3f1ec" />
                  <path d="M15 7 H21 V11 H15 Z" fill="#e04332" />
                  <rect
                    x="8"
                    y="17"
                    width="12"
                    height="18"
                    rx="4"
                    fill="#272a31"
                    stroke="#f3f1ec"
                    strokeWidth="1.2"
                  />
                  <line
                    x1="11"
                    y1="35"
                    x2="9"
                    y2="52"
                    stroke="#f3f1ec"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <line
                    x1="17"
                    y1="35"
                    x2="19"
                    y2="52"
                    stroke="#f3f1ec"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
