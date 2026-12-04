import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'

// Weighted mechanical easing — crisp settle, zero floaty bounce
export const EASE_MECHANICAL = [0.22, 1, 0.36, 1]

/**
 * Initializes Lenis smooth scrolling and bridges anchor clicks.
 */
export function SmoothScrollProvider({ children }) {
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion) return

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    })

    window.__lenis = lenis

    let rafId = 0
    function raf(time) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      delete window.__lenis
    }
  }, [prefersReducedMotion])

  return children
}

export function scrollToSection(id) {
  const target = document.getElementById(id)
  if (!target) return

  if (window.__lenis) {
    window.__lenis.scrollTo(target, { offset: -76 })
  } else {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

/**
 * Masked text reveal: slides text up out of an overflow-hidden track.
 */
export function RevealLine({ children, delay = 0, className = '' }) {
  const prefersReducedMotion = useReducedMotion()

  if (prefersReducedMotion) {
    return <span className={`block ${className}`}>{children}</span>
  }

  return (
    <span className="block overflow-hidden">
      <motion.span
        className={`block ${className}`}
        initial={{ y: '105%', opacity: 0 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{
          duration: 0.65,
          delay,
          ease: EASE_MECHANICAL,
        }}
      >
        {children}
      </motion.span>
    </span>
  )
}

/**
 * Subtle section/card entrance without aggressive zoom or bounce.
 */
export function RevealBlock({ children, delay = 0, className = '' }) {
  const prefersReducedMotion = useReducedMotion()

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={{ y: 18, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.55,
        delay,
        ease: EASE_MECHANICAL,
      }}
    >
      {children}
    </motion.div>
  )
}

/**
 * Circular gauge inspired by the XSR 155 single-pod instrument cluster.
 * Tracks overall page scroll progress cleanly.
 */
export function TachometerProgress({ className = '' }) {
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  })

  const radius = 11
  const circumference = 2 * Math.PI * radius

  return (
    <div
      className={`relative flex items-center justify-center w-8 h-8 ${className}`}
      title="Scroll progress"
      aria-hidden="true"
    >
      <svg className="w-8 h-8 -rotate-90" viewBox="0 0 28 28">
        <circle
          cx="14"
          cy="14"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="text-hairline"
        />
        <motion.circle
          cx="14"
          cy="14"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={circumference}
          style={{
            pathLength: smoothProgress,
          }}
          className="text-heritage-red"
        />
      </svg>
      <span className="absolute w-1.5 h-1.5 rounded-full bg-charcoal" />
    </div>
  )
}

/**
 * Reusable 3D perspective tilt wrapper with smooth spring physics.
 */
export function Tilt3DCard({
  children,
  className = '',
  intensity = 10,
  onClick,
  ...props
}) {
  const ref = useRef(null)
  const prefersReducedMotion = useReducedMotion()
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)

  const rotateX = useSpring(
    useTransform(my, [0, 1], [intensity, -intensity]),
    { stiffness: 240, damping: 22 },
  )
  const rotateY = useSpring(
    useTransform(mx, [0, 1], [-intensity, intensity]),
    { stiffness: 240, damping: 22 },
  )

  const handleMove = (e) => {
    if (prefersReducedMotion || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    mx.set((e.clientX - rect.left) / rect.width)
    my.set((e.clientY - rect.top) / rect.height)
  }

  const handleLeave = () => {
    mx.set(0.5)
    my.set(0.5)
  }

  return (
    <div style={{ perspective: 1000 }} className="h-full">
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        onClick={onClick}
        style={
          prefersReducedMotion
            ? undefined
            : { rotateX, rotateY, transformStyle: 'preserve-3d' }
        }
        whileHover={prefersReducedMotion ? undefined : { scale: 1.015 }}
        transition={{ duration: 0.2 }}
        className={`h-full ${className}`}
        {...props}
      >
        {children}
      </motion.div>
    </div>
  )
}
