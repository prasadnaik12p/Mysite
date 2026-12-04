import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDownRight, Code2 } from 'lucide-react'
import prasadPhoto from '../assets/hero-portrait.png'
import {
  EASE_MECHANICAL,
  RevealLine,
  Tilt3DCard,
  scrollToSection,
} from './MotionPrimitives'

export default function Hero({ introDone }) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="hero"
      className="pt-14 pb-20 sm:pt-20 sm:pb-28 border-b border-hairline"
    >
      <motion.div
        initial={false}
        animate={
          introDone && !prefersReducedMotion
            ? {
                opacity: [0, 1, 0.08, 1, 0.2, 1],
                x: [0, -5, 4, -3, 2, 0],
                filter: [
                  'brightness(0.35) saturate(0.5) contrast(1.2)',
                  'brightness(1.6) saturate(1.8) contrast(1.4)',
                  'brightness(0.15) saturate(0.3) contrast(2)',
                  'brightness(1.4) saturate(1.6) contrast(1.5)',
                  'brightness(0.3) saturate(0.4) contrast(1.8)',
                  'brightness(1) saturate(1) contrast(1)',
                ],
              }
            : { opacity: 1, x: 0, filter: 'brightness(1) saturate(1) contrast(1)' }
        }
        transition={
          introDone && !prefersReducedMotion
            ? {
                duration: 1,
                delay: 0.85,
                ease: 'linear',
                times: [0, 0.16, 0.28, 0.46, 0.58, 1],
              }
            : { duration: 0 }
        }
        style={{ perspective: 1400 }}
      >
        <Tilt3DCard intensity={4}>
          <div className="relative overflow-hidden rounded-2xl border border-hairline bg-surface p-5 shadow-2xl sm:rounded-3xl sm:p-8 lg:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border border-dashed border-heritage-red/15"
            />

            <div className="relative -mx-5 -mt-5 flex items-center justify-between gap-4 border-b border-white/10 bg-canvas/70 px-5 py-4 sm:-mx-8 sm:-mt-8 sm:px-8 sm:py-5 lg:-mx-10 lg:-mt-10 lg:px-10">
              <div className="flex items-center gap-2.5">
                <Code2 className="h-4 w-4 text-heritage-red sm:h-5 sm:w-5" aria-hidden="true" />
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-charcoal sm:text-xs sm:tracking-[0.2em]">
                  Developer Card
                </span>
              </div>
            </div>

            <div className="relative grid grid-cols-1 items-end gap-8 py-6 sm:gap-10 sm:py-8 lg:grid-cols-12 lg:gap-8 lg:py-10">
              <div className="lg:col-span-6">
                <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-charcoal sm:text-5xl lg:text-6xl">
                  <RevealLine>Prasad</RevealLine>
                </h1>

                <p                 className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-tach-amber sm:text-sm lg:text-base">
                  Web designer and full stack developer
                </p>

                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.24, ease: EASE_MECHANICAL }}
                  className="mt-4 max-w-xl text-sm leading-relaxed text-graphite sm:mt-5 sm:text-base lg:text-xl"
                >
                  I’m a Computer Science Engineering student and web developer
                  who enjoys turning ideas into useful, interactive web
                  applications. I work with modern technologies like React,
                  Next.js, Node.js, and MongoDB, and I’m focused on building
                  real-world projects while continuously improving my
                  development skills.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.32, ease: EASE_MECHANICAL }}
                  className="mt-7 flex flex-wrap items-center gap-3"
                >
                  <button
                    type="button"
                    onClick={() => scrollToSection('projects')}
                    className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-charcoal px-5 py-3 text-sm font-medium text-canvas transition-colors duration-200 hover:bg-heritage-red"
                  >
                    <span>Explore Projects</span>
                    <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                  </button>

                  <a
                    href="https://github.com/prasadnaik12p"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-4 py-3 text-sm font-medium text-charcoal transition-colors hover:border-charcoal"
                  >
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                    </svg>
                    <span>GitHub</span>
                  </a>

                  <a
                    href="https://linkedin.com/in/prasad-naikmoodbidri"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-4 py-3 text-sm font-medium text-charcoal transition-colors hover:border-charcoal"
                  >
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                    </svg>
                    <span>LinkedIn</span>
                  </a>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.94, rotateY: -12 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                transition={{ duration: 0.75, delay: 0.15, ease: EASE_MECHANICAL }}
                className="relative mx-auto h-[380px] w-full max-w-[420px] sm:h-[480px] lg:col-span-6 lg:h-[560px] lg:max-w-none"
                style={{ perspective: 1200 }}
              >
                <img
                  src={prasadPhoto}
                  alt="Prasad Naik"
                  className="absolute inset-0 h-full w-full object-contain object-bottom transition-transform duration-500 hover:scale-[1.03]"
                  style={{ transform: 'translateZ(20px)' }}
                />
              </motion.div>
            </div>

            <div className="relative mt-5 flex justify-end border-t border-white/10 pt-4">
              <div aria-hidden="true" className="flex h-5 items-stretch gap-[2px] opacity-70">
                {[2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 1, 3, 1, 2, 1, 2, 3].map((width, index) => (
                  <span key={index} className="bg-charcoal" style={{ width: `${width}px` }} />
                ))}
              </div>
            </div>
            <div className="relative mt-4 h-1 w-full rounded-full heritage-stripe" aria-hidden="true" />
          </div>
        </Tilt3DCard>
      </motion.div>
    </section>
  )
}
