import { useCallback, useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import {
  ArrowUpRight,
  Award,
  ChevronLeft,
  ChevronRight,
  ImagePlus,
  X,
} from 'lucide-react'
import { ACHIEVEMENTS } from '../data/achievements'
import { EASE_MECHANICAL, RevealLine } from './MotionPrimitives'

const DESKTOP_ROAD_PATH =
  'M500 50 C500 90 555 110 545 200 C535 320 455 405 455 600 C455 735 545 775 545 1000 C545 1135 455 1205 455 1400 C455 1510 500 1540 500 1550'
const MOBILE_ROAD_PATH =
  'M32 50 C32 90 38 110 32 200 C27 320 37 405 32 600 C27 735 37 775 32 1000 C27 1135 37 1205 32 1400 C28 1510 32 1540 32 1550'
const CONFETTI_PAPERS = [
  { x: 4, color: '#e04332', rotate: 210, delay: 0 },
  { x: 10, color: '#d99b38', rotate: -250, delay: 0.08 },
  { x: 16, color: '#f3f1ec', rotate: 180, delay: 0.16 },
  { x: 22, color: '#66d9ef', rotate: -310, delay: 0.03 },
  { x: 28, color: '#e04332', rotate: 280, delay: 0.12 },
  { x: 34, color: '#d99b38', rotate: -200, delay: 0.2 },
  { x: 40, color: '#f3f1ec', rotate: 320, delay: 0.06 },
  { x: 46, color: '#66d9ef', rotate: -280, delay: 0.14 },
  { x: 52, color: '#e04332', rotate: 240, delay: 0.02 },
  { x: 58, color: '#d99b38', rotate: -320, delay: 0.18 },
  { x: 64, color: '#f3f1ec', rotate: 270, delay: 0.1 },
  { x: 70, color: '#66d9ef', rotate: -210, delay: 0.22 },
  { x: 76, color: '#e04332', rotate: 300, delay: 0.04 },
  { x: 82, color: '#d99b38', rotate: -270, delay: 0.15 },
  { x: 88, color: '#f3f1ec', rotate: 230, delay: 0.07 },
  { x: 94, color: '#66d9ef', rotate: -300, delay: 0.19 },
]

export default function Achievements() {
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const [hoveredAchievement, setHoveredAchievement] = useState(null)
  const [isMobile, setIsMobile] = useState(false)
  const journeyRef = useRef(null)
  const desktopRoadRef = useRef(null)
  const mobileRoadRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: journeyRef,
    offset: ['start start', 'end end'],
  })
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 28,
    mass: 0.5,
  })

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 767px)')
    const updateViewport = () => setIsMobile(mediaQuery.matches)
    updateViewport()
    mediaQuery.addEventListener('change', updateViewport)
    return () => mediaQuery.removeEventListener('change', updateViewport)
  }, [])

  const scrollStops = [0, 0.12, 0.38, 0.63, 0.88, 1]
  const bikeX = useMotionValue('50%')
  const bikeY = useMotionValue('3%')
  const bikeHeading = useMotionValue(90)
  const bikeRotateY = useTransform(
    smoothProgress,
    scrollStops,
    [0, -16, 16, -16, 16, 0],
  )
  const bikeRotateX = useTransform(
    smoothProgress,
    scrollStops,
    [12, 3, 12, 3, 12, 8],
  )
  const bikeScale = useTransform(
    smoothProgress,
    scrollStops,
    [0.82, 1, 1.08, 1, 1.08, 0.86],
  )
  const wheelRotation = useTransform(smoothProgress, [0, 1], [0, 1080])
  const roadProgress = useTransform(smoothProgress, [0, 1], [0, 1])

  const placeBikeOnRoad = useCallback(
    (progress) => {
      const road = isMobile ? mobileRoadRef.current : desktopRoadRef.current
      if (!road) return

      const roadLength = road.getTotalLength()
      const distance = Math.min(roadLength, Math.max(0, progress * roadLength))
      const point = road.getPointAtLength(distance)
      const pointBefore = road.getPointAtLength(Math.max(0, distance - 2))
      const pointAfter = road.getPointAtLength(Math.min(roadLength, distance + 2))
      const viewBoxWidth = isMobile ? 360 : 1000
      const viewBoxHeight = 1600

      bikeX.set(`${(point.x / viewBoxWidth) * 100}%`)
      bikeY.set(`${(point.y / viewBoxHeight) * 100}%`)
      bikeHeading.set(
        (Math.atan2(
          pointAfter.y - pointBefore.y,
          pointAfter.x - pointBefore.x,
        ) *
          180) /
          Math.PI,
      )
    },
    [bikeHeading, bikeX, bikeY, isMobile],
  )

  useMotionValueEvent(smoothProgress, 'change', placeBikeOnRoad)

  useEffect(() => {
    placeBikeOnRoad(smoothProgress.get())
  }, [placeBikeOnRoad, smoothProgress])

  const openLightbox = (idx) => setLightboxIndex(idx)
  const closeLightbox = () => setLightboxIndex(null)

  const showPrev = (e) => {
    e.stopPropagation()
    setLightboxIndex((prev) =>
      prev === 0 ? ACHIEVEMENTS.length - 1 : prev - 1,
    )
  }

  const showNext = (e) => {
    e.stopPropagation()
    setLightboxIndex((prev) =>
      prev === ACHIEVEMENTS.length - 1 ? 0 : prev + 1,
    )
  }

  const activeItem =
    lightboxIndex !== null ? ACHIEVEMENTS[lightboxIndex] : null

  return (
    <section
      id="achievements"
      className="py-20 sm:py-24 border-b border-hairline"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-heritage-red mb-3">
            03 / Achievements
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-charcoal">
            <RevealLine>Milestones &amp; moments.</RevealLine>
          </h2>
        </div>
        <p className="text-sm text-graphite max-w-sm">
          A continuous ride through the moments that shaped the journey.
        </p>
      </div>

      <div ref={journeyRef} className="relative mt-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          <svg
            viewBox="0 0 1000 1600"
            preserveAspectRatio="none"
            className="hidden h-full w-full md:block"
            fill="none"
          >
            <path
              d="M0 400 72 350 128 376 194 298 258 370 320 314 390 383 452 325 520 385 590 312 660 384 726 322 796 389 858 326 930 386 1000 335V1600H0Z"
              fill="#07080a"
              opacity=".62"
            />
            <path d={DESKTOP_ROAD_PATH} stroke="#050607" strokeWidth="64" strokeLinecap="round" />
            <path
              ref={desktopRoadRef}
              d={DESKTOP_ROAD_PATH}
              stroke="#202329"
              strokeWidth="42"
              strokeLinecap="round"
            />
            <path d={DESKTOP_ROAD_PATH} stroke="#626770" strokeWidth="1.5" strokeLinecap="round" opacity=".55" />
            <path d={DESKTOP_ROAD_PATH} stroke="#e04332" strokeWidth="2" strokeDasharray="1 22" strokeLinecap="round" opacity=".75" />
            <motion.path
              d={DESKTOP_ROAD_PATH}
              stroke="#e04332"
              strokeWidth="3"
              strokeLinecap="round"
              style={{
                pathLength: roadProgress,
                filter: 'drop-shadow(0 0 7px rgba(224, 67, 50, 0.9))',
              }}
            />
            <path
              d="M0 1300 82 1250 148 1278 215 1214 286 1280 358 1230 430 1295 500 1238 574 1293 648 1229 720 1290 795 1235 866 1299 938 1250 1000 1280V1600H0Z"
              fill="#08090b"
              opacity=".72"
            />
          </svg>

          <svg
            viewBox="0 0 360 1600"
            preserveAspectRatio="none"
            className="h-full w-full md:hidden"
            fill="none"
          >
            <path
              d="M0 420 38 380 72 408 108 360 142 410 180 372 220 414 260 368 304 412 360 375V1600H0Z"
              fill="#07080a"
              opacity=".5"
            />
            <path d={MOBILE_ROAD_PATH} stroke="#050607" strokeWidth="48" strokeLinecap="round" />
            <path
              ref={mobileRoadRef}
              d={MOBILE_ROAD_PATH}
              stroke="#202329"
              strokeWidth="32"
              strokeLinecap="round"
            />
            <path d={MOBILE_ROAD_PATH} stroke="#e04332" strokeWidth="1.5" strokeDasharray="1 18" strokeLinecap="round" opacity=".8" />
            <motion.path
              d={MOBILE_ROAD_PATH}
              stroke="#e04332"
              strokeWidth="2"
              strokeLinecap="round"
              style={{
                pathLength: roadProgress,
                filter: 'drop-shadow(0 0 6px rgba(224, 67, 50, 0.9))',
              }}
            />
          </svg>
        </div>

        {ACHIEVEMENTS.map((item, idx) => {
          const isLeft = idx % 2 === 0
          const numberPosition = isLeft
            ? 'md:col-start-3 md:justify-self-start'
            : 'md:col-start-1 md:justify-self-end'
          const cardPosition = isLeft
            ? 'md:col-start-1 md:justify-self-end'
            : 'md:col-start-3 md:justify-self-start'
          const milestoneNumber = String(idx + 1).padStart(2, '0')

          return (
            <div
              key={item.id}
              className="relative z-10 grid min-h-[400px] grid-cols-1 items-center md:min-h-[400px] md:grid-cols-[1fr_80px_1fr]"
            >
              <div
                aria-hidden="true"
                className={`hidden flex-col px-2 md:flex ${numberPosition}`}
              >
                <span className="font-display text-7xl font-black italic leading-none text-charcoal/[0.07] lg:text-8xl">
                  {milestoneNumber}
                </span>
                <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.2em] text-steel/60">
                  Milestone
                </span>
              </div>

              <motion.button
                type="button"
                onClick={() => openLightbox(idx)}
                onHoverStart={() => setHoveredAchievement(idx)}
                onHoverEnd={() => setHoveredAchievement(null)}
                data-cursor="view"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4, borderColor: 'rgba(224,67,50,0.65)' }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.05,
                  ease: EASE_MECHANICAL,
                }}
                className={`group relative ml-20 w-[calc(100%-5rem)] max-w-[420px] overflow-hidden rounded-2xl border border-hairline bg-surface/90 p-0 text-left shadow-[0_16px_44px_rgba(0,0,0,0.18)] backdrop-blur-md md:ml-0 md:w-full ${cardPosition}`}
              >
                <div className="relative aspect-video overflow-hidden border-b border-hairline bg-subtle">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center gap-2 bg-[radial-gradient(ellipse_at_50%_70%,rgba(224,67,50,0.12),transparent_60%)] px-4 text-center">
                      <ImagePlus className="h-6 w-6 text-heritage-red/80" />
                      <span className="font-mono text-[10px] leading-relaxed text-graphite sm:text-xs">
                        {item.placeholderLabel}
                      </span>
                    </div>
                  )}
                  <span className="absolute left-3 top-3 rounded-full border border-white/10 bg-canvas/85 px-2.5 py-1 font-mono text-[10px] text-charcoal backdrop-blur-sm">
                    {item.date}
                  </span>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-30 overflow-hidden"
                  >
                    {CONFETTI_PAPERS.map((paper, paperIndex) => (
                      <motion.span
                        key={paperIndex}
                        className="absolute h-2.5 w-1.5 rounded-[1px] shadow-[0_0_6px_rgba(255,255,255,0.2)]"
                        style={{
                          left: `${paper.x}%`,
                          top: '-10%',
                          backgroundColor: paper.color,
                        }}
                        initial={{ opacity: 0 }}
                        animate={
                          hoveredAchievement === idx
                            ? {
                                top: '110%',
                                x: paperIndex % 2 === 0 ? -12 : 12,
                                opacity: [0, 1, 1, 0],
                                rotate: paper.rotate,
                              }
                            : { top: '-10%', x: 0, opacity: 0, rotate: 0 }
                        }
                        transition={{
                          duration: 0.95 + (paperIndex % 4) * 0.12,
                          delay: hoveredAchievement === idx ? paper.delay : 0,
                          ease: 'easeOut',
                        }}
                      />
                    ))}
                  </div>
                  <span className="absolute bottom-0 left-0 h-px w-full heritage-stripe opacity-80" />
                </div>

                <div className="relative p-4 sm:p-5">
                  <span className="pointer-events-none absolute right-4 top-1 font-display text-7xl font-black italic leading-none text-charcoal/[0.035]">
                    {milestoneNumber}
                  </span>
                  <div className="relative flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-heritage-red">
                    <Award className="h-4 w-4 shrink-0" />
                    <span className="truncate">{item.event}</span>
                  </div>
                  <h3 className="relative mt-2 font-display text-lg font-bold leading-snug text-charcoal transition-colors group-hover:text-white sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="relative mt-2 line-clamp-2 text-sm leading-relaxed text-graphite">
                    {item.caption}
                  </p>
                  <div className="relative mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-heritage-red transition-colors group-hover:text-tach-amber">
                      {item.image ? 'View Photo' : 'Add Photo'}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                    {!item.image && (
                      <ImagePlus className="h-4 w-4 text-steel/70" aria-hidden="true" />
                    )}
                  </div>
                </div>
              </motion.button>
            </div>
          )
        })}

        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute z-20"
          style={{
            left: bikeX,
            top: bikeY,
            rotateX: bikeRotateX,
            rotateY: bikeRotateY,
            rotateZ: bikeHeading,
            scale: bikeScale,
            transformPerspective: 700,
            transformStyle: 'preserve-3d',
          }}
        >
          <div
            className="-translate-x-1/2 -translate-y-1/2"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div className="relative h-8 w-14 md:h-16 md:w-28">
              <span className="absolute left-1 top-[62%] h-3 w-5 rounded-full bg-heritage-red/80 blur-[7px] animate-pulse" />
              <span className="absolute right-0 top-[39%] h-4 w-6 rounded-full bg-tach-amber/80 blur-[8px] animate-pulse" />
              <svg viewBox="0 0 140 72" className="relative z-10 h-full w-full drop-shadow-[0_0_8px_rgba(224,67,50,0.45)]">
                <motion.g
                  style={{ rotate: wheelRotation, transformOrigin: '30px 53px' }}
                >
                  <circle cx="30" cy="53" r="13" fill="#08090b" stroke="#a4a8b0" strokeWidth="3" />
                  <circle cx="30" cy="53" r="8" fill="none" stroke="#555a63" strokeWidth="1.5" />
                  <path d="M30 45v16m-8-8h16m-14-6 12 12m0-12L24 59" stroke="#8b9098" strokeWidth="1" />
                </motion.g>
                <motion.g
                  style={{ rotate: wheelRotation, transformOrigin: '111px 53px' }}
                >
                  <circle cx="111" cy="53" r="13" fill="#08090b" stroke="#a4a8b0" strokeWidth="3" />
                  <circle cx="111" cy="53" r="8" fill="none" stroke="#555a63" strokeWidth="1.5" />
                  <path d="M111 45v16m-8-8h16m-14-6 12 12m0-12L105 59" stroke="#8b9098" strokeWidth="1" />
                </motion.g>
                <path d="M30 53 49 34l29-5 33 24M48 35l12 16h31l20 2" fill="#111318" stroke="#8b9098" strokeWidth="3" strokeLinejoin="round" />
                <path d="m49 35 14-13 25-2 17 10-7 12-29 5-18-5Z" fill="#202329" stroke="#c4c7cc" strokeWidth="1.5" />
                <path d="m64 29 22-5 10 5" stroke="#e04332" strokeWidth="2.5" strokeLinecap="round" />
                <path d="m90 31 16-10 12 4 7 11-7 13-21-1-8-8Z" fill="#1e2127" stroke="#8b9098" strokeWidth="2" />
                <path d="m106 35 10 18m-5-23 13 22" stroke="#d99b38" strokeWidth="3" strokeLinecap="round" />
                <circle cx="125" cy="31" r="6" fill="#f3f1ec" stroke="#d99b38" strokeWidth="2" />
                <path d="m34 34 12-2 11 8-7 8-16-3Z" fill="#181a1f" stroke="#8b9098" strokeWidth="1.5" />
                <path d="m52 35 18-11 13-4" stroke="#f3f1ec" strokeWidth="4" strokeLinecap="round" />
                <path d="m51 39-9 12m30-13 3 14" stroke="#f3f1ec" strokeWidth="3" strokeLinecap="round" />
                <circle cx="80" cy="14" r="7" fill="#17191d" stroke="#f3f1ec" strokeWidth="1.5" />
                <path d="M74 13c4-8 13-8 16 0l-2 5h-13l-3-3Z" fill="#272a31" stroke="#e04332" strokeWidth="1.5" />
                <path d="M20 39h-5" stroke="#e04332" strokeWidth="3" strokeLinecap="round" />
                <path d="M128 28h7" stroke="#d99b38" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-charcoal/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.25, ease: EASE_MECHANICAL }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-2xl bg-canvas border border-hairline overflow-hidden shadow-2xl"
            >
              <div className="relative aspect-[16/10] bg-subtle flex items-center justify-center">
                {activeItem.image ? (
                  <img
                    src={activeItem.image}
                    alt={activeItem.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-center p-8">
                    <ImagePlus className="w-10 h-10 text-heritage-red mx-auto mb-2" />
                    <p className="font-mono text-xs text-charcoal">
                      {activeItem.placeholderLabel}
                    </p>
                  </div>
                )}

                <button
                  type="button"
                  onClick={closeLightbox}
                  className="absolute top-3 right-3 p-2 rounded-full bg-charcoal/80 text-canvas hover:bg-heritage-red transition-colors cursor-pointer"
                  aria-label="Close lightbox"
                >
                  <X className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={showPrev}
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-charcoal/80 text-canvas hover:bg-heritage-red transition-colors cursor-pointer"
                  aria-label="Previous achievement"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={showNext}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-charcoal/80 text-canvas hover:bg-heritage-red transition-colors cursor-pointer"
                  aria-label="Next achievement"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6">
                <span className="font-mono text-xs text-heritage-red">
                  {activeItem.date} · {activeItem.event}
                </span>
                <h3 className="font-display text-xl font-bold text-charcoal mt-1">
                  {activeItem.title}
                </h3>
                <p className="text-sm text-graphite mt-2">
                  {activeItem.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
