import { useEffect, useState } from 'react'
import IntroSequence from './components/IntroSequence'
import CustomCursor from './components/CustomCursor'
import BikeRoadDivider from './components/BikeRoadDivider'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Achievements from './components/Achievements'
import ExperienceSkills from './components/ExperienceSkills'
import Contact from './components/Contact'
import { SmoothScrollProvider } from './components/MotionPrimitives'

export default function App() {
  const [introDone, setIntroDone] = useState(false)
  const [theme, setTheme] = useState(() =>
    window.localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark',
  )

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  useEffect(() => {
    const updatePointerPosition = (event) => {
      document.documentElement.style.setProperty('--pointer-x', `${event.clientX}px`)
      document.documentElement.style.setProperty('--pointer-y', `${event.clientY}px`)
    }

    window.addEventListener('mousemove', updatePointerPosition, { passive: true })
    return () => window.removeEventListener('mousemove', updatePointerPosition)
  }, [])

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'))
  }

  return (
    <SmoothScrollProvider>
      {!introDone && <IntroSequence onComplete={() => setIntroDone(true)} />}
      <CustomCursor />
      <div className="relative min-h-screen text-charcoal">
        <div className="background-grid" aria-hidden="true" />
        <div className="pointer-glow" aria-hidden="true" />
        <div className="relative z-10">
          <Navbar theme={theme} onToggleTheme={toggleTheme} />

          <main className="max-w-6xl mx-auto px-5 sm:px-8">
            <Hero introDone={introDone} />
            <BikeRoadDivider label="01 · ENGINE & STORY" />
            <About />
            <BikeRoadDivider label="02 · GARAGE & BUILDS" />
            <Projects />
            <BikeRoadDivider label="03 · PODIUM & WINS" />
            <Achievements />
            <BikeRoadDivider label="04 · 6-SPEED STACK" />
            <ExperienceSkills />
            <BikeRoadDivider label="05 · FINISH LINE" />
            <Contact />
          </main>
        </div>
      </div>
    </SmoothScrollProvider>
  )
}
