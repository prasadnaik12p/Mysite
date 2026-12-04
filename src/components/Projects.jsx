import { useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion'
import {
  Activity,
  ArrowUpRight,
  Code2,
  MapPin,
  MessagesSquare,
  X,
} from 'lucide-react'
import { PROJECTS } from '../data/projects'
import { EASE_MECHANICAL, RevealLine } from './MotionPrimitives'

const FILTERS = ['All', 'Full Stack', 'Real-Time', 'More']

function ProjectVisual({ project }) {
  const ProjectIcon =
    project.id === 'hiddenvoice'
      ? MessagesSquare
      : project.id === 'donor-connect'
        ? Activity
        : project.id === 'surakshamap'
          ? MapPin
          : Code2

  if (project.image) {
    return (
      <div
          aria-hidden="true"
          className="relative mb-5 h-40 overflow-hidden rounded-xl border border-hairline bg-[#0d0f12]"
      >
          <img
            src={project.image}
            alt=""
            className="h-full w-full object-cover object-top"
          />
      </div>
    )
  }

  return (
    <div
      aria-hidden="true"
      className="relative mb-5 h-40 overflow-hidden rounded-xl border border-hairline bg-[#0d0f12]"
    >
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-heritage-red/[0.08] via-transparent to-tach-amber/[0.07]" />

      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
        className="absolute -right-10 -top-20 h-56 w-56 rounded-full border border-dashed border-heritage-red/25"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
        className="absolute -right-2 -top-12 h-40 w-40 rounded-full border border-tach-amber/15"
      />

      <svg viewBox="0 0 420 180" className="absolute inset-0 h-full w-full">
        <path
          d={
            project.category === 'Real-Time'
              ? 'M20 142 C90 142 82 54 155 54 S216 136 282 92 340 30 400 30'
              : 'M20 145 H104 L145 95 H232 L278 48 H400'
          }
          fill="none"
          stroke="#e04332"
          strokeOpacity=".7"
          strokeWidth="1.5"
          strokeDasharray="5 7"
        />
        {[20, 104, 155, 232, 282, 400].map((x, nodeIndex) => (
          <circle
            key={x}
            cx={x}
            cy={[142, 145, 54, 95, 92, 30][nodeIndex]}
            r="3"
            fill={nodeIndex % 2 === 0 ? '#d99b38' : '#e04332'}
          />
        ))}
      </svg>

      <div className="absolute left-5 top-1/2 flex -translate-y-1/2 items-center gap-4">
        <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-white/15 bg-canvas/80 text-tach-amber shadow-[0_0_30px_rgba(217,155,56,0.12)] backdrop-blur-sm sm:h-[4.5rem] sm:w-[4.5rem]">
          <span className="absolute inset-1 rounded-full border border-dashed border-heritage-red/30" />
          <ProjectIcon className="h-7 w-7" strokeWidth={1.5} />
        </div>
        <div className="hidden sm:block">
          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-steel">
            Build / {project.index}
          </p>
          <p className="mt-1 font-display text-sm font-semibold text-charcoal">
            {project.category}
          </p>
        </div>
      </div>

      <div className="absolute right-4 top-4 flex items-center gap-2">
        {project.isPlaceholder && (
          <span className="rounded border border-tach-amber/30 bg-canvas/75 px-2 py-1 font-mono text-[9px] uppercase tracking-wider text-tach-amber">
            Template
          </span>
        )}
        {project.year && (
          <span className="rounded border border-white/10 bg-canvas/75 px-2 py-1 font-mono text-[10px] text-charcoal backdrop-blur-sm">
            {project.year}
          </span>
        )}
      </div>

      <div className="absolute bottom-3 left-5 right-4 flex items-center gap-2">
        <span className="h-px w-8 heritage-stripe" />
        <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-steel">
          System blueprint
        </span>
      </div>
    </div>
  )
}

function ProjectCard({ project, index, onSelect }) {
  const cardRef = useRef(null)
  const mouseX = useMotionValue(0.5)
  const mouseY = useMotionValue(0.5)

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [5, -5]), {
    stiffness: 260,
    damping: 24,
  })
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-5, 5]), {
    stiffness: 260,
    damping: 24,
  })

  const handleMouseMove = (e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    mouseX.set((e.clientX - rect.left) / rect.width)
    mouseY.set((e.clientY - rect.top) / rect.height)
  }

  const handleMouseLeave = () => {
    mouseX.set(0.5)
    mouseY.set(0.5)
  }

  return (
    <motion.article
      layout
      className="h-full"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, delay: index * 0.05, ease: EASE_MECHANICAL }}
      style={{ perspective: 900 }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={() => onSelect(project)}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        data-cursor="view"
        className="project-card group relative h-full rounded-2xl border border-hairline p-5 cursor-pointer transition-colors duration-200 hover:border-charcoal/50 flex flex-col justify-between overflow-hidden sm:p-6"
      >
        {/* Top sweep stripe on hover */}
        <span
          aria-hidden="true"
          className="absolute top-0 left-0 right-0 h-1 heritage-stripe origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"
        />

        <div>
          <ProjectVisual project={project} />
          <div className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-heritage-red">
            <span>{project.index}</span>
            <span className="h-px w-5 bg-heritage-red/50" />
            <span className="text-steel">{project.type}</span>
          </div>

          <h3 className="font-display text-xl font-bold text-charcoal transition-colors group-hover:text-heritage-red sm:text-2xl">
            {project.title}
          </h3>
          <p className="mt-0.5 font-mono text-xs text-graphite">
            {project.subtitle}
          </p>

          <p className="mt-3 text-sm leading-relaxed text-graphite">
            {project.summary}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-hairline">
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.stack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="font-mono text-[11px] px-2 py-0.5 rounded bg-subtle text-charcoal"
              >
                {tech}
              </span>
            ))}
            {project.stack.length > 4 && (
              <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-subtle text-steel">
                +{project.stack.length - 4}
              </span>
            )}
          </div>

          <div className="flex items-center justify-between text-xs font-medium text-charcoal">
            <span className="font-mono text-[11px] text-steel">
              {project.type}
            </span>
            <span className="inline-flex items-center gap-1 group-hover:text-heritage-red transition-colors">
              <span>Spec Sheet</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </motion.div>
    </motion.article>
  )
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [selected, setSelected] = useState(null)

  const filtered =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter)

  return (
    <section id="projects" className="py-20 sm:py-24 border-b border-hairline">
      {/* Header + Gear-shift filter */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-heritage-red mb-3">
            02 / Projects
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-charcoal">
            <RevealLine>Built &amp; shipped.</RevealLine>
          </h2>
        </div>

        <div
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full border border-hairline bg-surface self-start"
          role="tablist"
          aria-label="Filter projects"
        >
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  isActive ? 'text-canvas' : 'text-graphite hover:text-charcoal'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-gear-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-charcoal -z-0"
                  />
                )}
                <span className="relative z-10">{filter}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Grid */}
      <motion.div
        layout
        className="grid auto-rows-fr grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onSelect={setSelected}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Spec Sheet Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-charcoal/60 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.25, ease: EASE_MECHANICAL }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl border border-hairline bg-canvas p-6 sm:p-8 shadow-xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-xs text-heritage-red font-semibold">
                    SPEC // {selected.index}
                    {selected.year && ` · ${selected.year}`}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-charcoal mt-1">
                    {selected.title}
                  </h3>
                  <p className="font-mono text-xs text-graphite">
                    {selected.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="p-2 rounded-full border border-hairline bg-surface text-charcoal hover:border-charcoal cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="h-0.5 w-full heritage-stripe rounded-full my-5" />

              <p className="text-sm text-graphite leading-relaxed">
                {selected.summary}
              </p>

              <ul className="mt-4 space-y-2">
                {selected.highlights.map((item) => (
                  <li
                    key={item}
                    className="text-sm text-charcoal flex items-start gap-2.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-heritage-red mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {selected.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[11px] px-2.5 py-1 rounded bg-subtle text-charcoal"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {selected.github && (
                <div className="mt-6 pt-4 border-t border-hairline flex justify-end">
                  <a
                    href={selected.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 bg-charcoal text-canvas px-4 py-2 rounded-full text-xs font-medium hover:bg-heritage-red transition-colors"
                  >
                    <span>View on GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
