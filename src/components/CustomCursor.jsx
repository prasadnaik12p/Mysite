import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

/**
 * Motorcycle handlebar and front-wheel cursor for fine-pointer devices.
 * Respects prefers-reduced-motion and hides automatically on touch devices.
 */
export default function CustomCursor() {
  const prefersReducedMotion = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [variant, setVariant] = useState('default') // 'default' | 'pointer' | 'view'

  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)

  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.5 })
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.5 })

  useEffect(() => {
    if (prefersReducedMotion) {
      setEnabled(false)
      return
    }
    const finePointer = window.matchMedia('(pointer: fine)').matches
    if (!finePointer) {
      setEnabled(false)
      return
    }

    setEnabled(true)

    const onMove = (e) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
      if (!visible) setVisible(true)

      const target = e.target
      if (!(target instanceof Element)) return

      const viewEl = target.closest('[data-cursor="view"]')
      if (viewEl) {
        setVariant('view')
        return
      }

      const interactiveEl = target.closest(
        'a, button, [role="button"], input, textarea, [data-cursor="pointer"]',
      )
      setVariant(interactiveEl ? 'pointer' : 'default')
    }

    const onLeave = () => setVisible(false)
    const onEnter = () => setVisible(true)

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
    }
  }, [prefersReducedMotion, mouseX, mouseY, visible])

  useEffect(() => {
    if (!enabled) return
    const root = document.documentElement
    root.classList.add('custom-cursor-enabled')
    return () => root.classList.remove('custom-cursor-enabled')
  }, [enabled])

  if (!enabled) return null

  const isPointer = variant === 'pointer'
  const isView = variant === 'view'
  const cursorColor = isPointer
    ? '#e04332'
    : isView
      ? '#d99b38'
      : '#f3f1ec'

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[9999]"
      aria-hidden="true"
    >
      <motion.div
        className="fixed top-0 left-0 flex h-[52px] w-[64px] -translate-x-1/2 -translate-y-1/2 items-center justify-center"
        style={{
          x: ringX,
          y: ringY,
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: isView ? 1.18 : isPointer ? 1.08 : 1,
        }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
      >
        <svg
          viewBox="0 0 64 52"
          className="h-full w-full overflow-visible drop-shadow-[0_1px_4px_rgba(0,0,0,0.75)]"
          fill="none"
        >
          <path
            d="M13 10h38M10 7v6m44-6v6M32 10v10m-6 0 2 9m10-9-2 9"
            stroke={cursorColor}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="37" r="11" stroke={cursorColor} strokeWidth="2.5" />
          <circle cx="32" cy="37" r="6.5" stroke="#d99b38" strokeWidth="1.5" />
          <path
            d="M32 30.5v13M25.5 37h13M27.4 32.4l9.2 9.2m0-9.2-9.2 9.2"
            stroke={cursorColor}
            strokeWidth="1"
            opacity=".7"
          />
          <circle cx="32" cy="37" r="2" fill={cursorColor} />
        </svg>
      </motion.div>
    </div>
  )
}
