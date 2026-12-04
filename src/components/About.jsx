import { GraduationCap } from 'lucide-react'
import { motion } from 'framer-motion'
import { RevealBlock, RevealLine } from './MotionPrimitives'

const EDUCATION = [
  {
    school: 'St Joseph Engineering College, Mangaluru',
    degree: 'B.E. in Computer Science Engineering',
    period: 'Aug 2023 – Jun 2027',
    score: 'CGPA: 8.6 / 10',
  },
  {
    school: 'Sri Mahaveera PU College, Moodbidri',
    degree: 'Pre-University Course (PCMB)',
    period: '2021 – 2023',
    score: '90% (540 / 600)',
  },
]

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-24 border-b border-hairline">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        {/* Left column */}
        <div className="lg:col-span-5">
          <p className="font-mono text-xs uppercase tracking-widest text-heritage-red mb-3">
            01 / About
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-charcoal">
            <RevealLine>Curious by nature,</RevealLine>
            <RevealLine delay={0.07} className="text-graphite">
              practical by approach.
            </RevealLine>
          </h2>

          <RevealBlock delay={0.12}>
            <div className="relative mt-7 aspect-[16/9] w-full max-w-[380px] overflow-hidden rounded-2xl border border-hairline bg-gradient-to-br from-surface via-canvas to-[#111316] shadow-xl">
              <div
                aria-hidden="true"
                className="absolute -right-12 -top-16 h-48 w-48 rounded-full border border-dashed border-heritage-red/20"
              />
              <motion.div
                className="absolute left-[6%] top-[15%] z-10 aspect-square w-[min(150px,40vw)] rounded-full border-[5px] border-[#454a53] p-1.5"
                style={{
                  transformPerspective: 700,
                  transformStyle: 'preserve-3d',
                  background:
                    'radial-gradient(circle at 35% 25%, #343941 0%, #17191d 42%, #08090b 75%)',
                  boxShadow:
                    'inset 0 2px 8px rgba(255,255,255,0.12), 0 14px 24px rgba(0,0,0,0.7)',
                }}
                animate={{
                  rotateX: [9, 14, 9],
                  rotateY: [-12, -4, -12],
                  y: [0, -2, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <div className="relative h-full w-full rounded-full border border-white/10 bg-[#0b0c0e] shadow-[inset_0_0_18px_rgba(0,0,0,0.9)]">
                  <svg
                    viewBox="0 0 100 100"
                    className="absolute inset-1 h-[calc(100%-8px)] w-[calc(100%-8px)]"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle cx="50" cy="50" r="42" stroke="#373c44" strokeWidth="1.5" />
                    <circle cx="50" cy="50" r="36" stroke="#6e737d" strokeDasharray="1.5 5.5" strokeWidth="2" opacity=".8" />
                    <path d="M19 69a36 36 0 0 1 55-46" stroke="#d99b38" strokeWidth="3" strokeLinecap="round" />
                    <path d="M74 23a36 36 0 0 1 9 23" stroke="#e04332" strokeWidth="3" strokeLinecap="round" />
                    <path d="M50 11v7m-28 4 5 5m-16 23h7m3 28 6-4m46-53-4 6m17 22h-7" stroke="#a4a8b0" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                  <motion.div
                    className="absolute left-1/2 top-1/2 h-[2px] w-[38%] origin-left rounded-full bg-heritage-red shadow-[0_0_8px_rgba(224,67,50,0.85)]"
                    style={{ transformOrigin: '0% 50%' }}
                    initial={{ rotate: -130 }}
                    animate={{ rotate: [-130, 125, -65, 92, -130] }}
                    transition={{
                      duration: 2.6,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                  <span className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#b9bec5] bg-tach-amber shadow-[0_0_8px_rgba(217,155,56,0.7)]" />
                </div>
              </motion.div>

              <div className="absolute left-[56%] right-[8%] top-1/2 -translate-y-1/2">
                <div className="mb-3 h-px w-full bg-gradient-to-r from-hairline via-steel/50 to-transparent" />
                <div className="flex h-10 items-end gap-1.5">
                  {[12, 21, 15, 27, 18, 31, 23, 35].map((height, index) => (
                    <motion.span
                      key={index}
                      className={`flex-1 rounded-t-sm ${
                        index > 5 ? 'bg-heritage-red' : 'bg-tach-amber'
                      }`}
                      animate={{
                        height: [
                          `${height * 0.35}px`,
                          `${height}px`,
                          `${height * 0.55}px`,
                          `${height * 0.9}px`,
                        ],
                        opacity: [0.55, 1, 0.7, 1],
                      }}
                      transition={{
                        duration: 0.8 + (index % 3) * 0.16,
                        delay: index * 0.07,
                        repeat: Infinity,
                        repeatType: 'mirror',
                        ease: 'easeInOut',
                      }}
                    />
                  ))}
                </div>
                <div className="mt-3 h-px w-4/5 bg-gradient-to-r from-heritage-red/70 to-transparent" />
              </div>
              <div className="absolute bottom-3 left-4 right-4 h-1 rounded-full heritage-stripe opacity-80" />
            </div>
          </RevealBlock>
        </div>

        {/* Right column */}
        <div className="lg:col-span-7 space-y-8">
          <RevealBlock>
            <p className="text-base text-graphite leading-relaxed">
              I’m a Computer Science Engineering student who enjoys turning
              ideas into working products. I like building web applications,
              exploring new technologies, and learning by solving real
              problems. My projects have given me hands-on experience with
              modern web development, real-time features, authentication, APIs,
              and databases.
            </p>
          </RevealBlock>

          {/* Education */}
          <div className="space-y-4">
            <p className="font-mono text-xs uppercase tracking-widest text-steel">
              Education
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {EDUCATION.map((edu, idx) => (
                <RevealBlock key={edu.school} delay={idx * 0.08}>
                  <div className="h-full rounded-xl border border-hairline bg-surface p-5 hover:border-charcoal/40 transition-colors">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <GraduationCap className="w-4 h-4 text-heritage-red shrink-0" />
                      <span className="font-mono text-[11px] text-steel">
                        {edu.period}
                      </span>
                    </div>
                    <h3 className="font-display font-semibold text-base text-charcoal leading-snug">
                      {edu.school}
                    </h3>
                    <p className="text-sm text-graphite mt-1">{edu.degree}</p>
                    <p className="font-mono text-xs font-medium text-charcoal mt-3 inline-block px-2.5 py-1 rounded bg-subtle">
                      {edu.score}
                    </p>
                  </div>
                </RevealBlock>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
