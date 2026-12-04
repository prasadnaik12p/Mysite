import { Briefcase, CalendarDays, Cpu, MapPin } from 'lucide-react'
import {
  RevealBlock,
  RevealLine,
  Tilt3DCard,
} from './MotionPrimitives'

const EXPERIENCE = [
  {
    company: 'DecodeLabs',
    role: 'Full Stack Developer Virtual Intern',
    period: 'Jul 2026 – Aug 2026',
    mode: 'Remote',
    techStack: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    bullets: [
      'Developed full-stack web applications with the MERN stack.',
      'Built responsive React interfaces and REST APIs with Node.js and Express.js.',
      'Worked with MongoDB for data modeling, management, and application integration.',
    ],
  },
]

const SKILL_GROUPS = [
  {
    gear: 'G1',
    title: 'Languages',
    level: 90,
    items: ['Java', 'TypeScript', 'JavaScript', 'Python', 'C'],
  },
  {
    gear: 'G2',
    title: 'Frontend',
    level: 92,
    items: ['React.js', 'Next.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'ShadCN UI'],
  },
  {
    gear: 'G3',
    title: 'Backend',
    level: 88,
    items: ['Node.js', 'Express.js', 'REST APIs', 'Next.js API Routes', 'Socket.IO'],
  },
  {
    gear: 'G4',
    title: 'Databases',
    level: 85,
    items: ['MongoDB', 'MySQL'],
  },
  {
    gear: 'G5',
    title: 'Authentication',
    level: 86,
    items: ['JWT', 'NextAuth', 'Passport.js', 'Zod'],
  },
  {
    gear: 'G6',
    title: 'Tools & Platforms',
    level: 88,
    items: ['Git', 'GitHub', 'Postman', 'Firebase', 'Cloudinary', 'VS Code'],
  },
]

const TECH_LOGOS = {
  Java: { mark: 'J', color: '#f89820' },
  TypeScript: { mark: 'TS', color: '#3178c6' },
  JavaScript: { mark: 'JS', color: '#f7df1e' },
  Python: { mark: 'Py', color: '#ffd43b' },
  C: { mark: 'C', color: '#659ad2' },
  'React.js': { mark: 'R', color: '#61dafb' },
  'Next.js': { mark: 'N', color: '#f3f1ec' },
  HTML5: { mark: '5', color: '#e34f26' },
  CSS3: { mark: '3', color: '#1572b6' },
  'Tailwind CSS': { mark: 'TW', color: '#38bdf8' },
  'ShadCN UI': { mark: 'sh', color: '#f3f1ec' },
  'Node.js': { mark: 'N', color: '#68a063' },
  'Express.js': { mark: 'Ex', color: '#f3f1ec' },
  'REST APIs': { mark: 'API', color: '#7cbd7d' },
  'Next.js API Routes': { mark: 'API', color: '#f3f1ec' },
  'Socket.IO': { mark: 'IO', color: '#f3f1ec' },
  MongoDB: { mark: 'M', color: '#47a248' },
  MySQL: { mark: 'SQL', color: '#00758f' },
  JWT: { mark: 'JWT', color: '#d0a6ff' },
  NextAuth: { mark: 'A', color: '#f3f1ec' },
  'Passport.js': { mark: 'P', color: '#34a853' },
  Zod: { mark: 'Z', color: '#659ad2' },
  Git: { mark: 'git', color: '#f05032' },
  GitHub: { mark: 'GH', color: '#f3f1ec' },
  Postman: { mark: 'P', color: '#ff6c37' },
  Firebase: { mark: 'F', color: '#ffca28' },
  Cloudinary: { mark: 'C', color: '#7f8cff' },
  'VS Code': { mark: '<>', color: '#007acc' },
}

const TECH_DOCS = {
  Java: 'https://docs.oracle.com/en/java/',
  TypeScript: 'https://www.typescriptlang.org/docs/',
  JavaScript: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
  Python: 'https://docs.python.org/3/',
  C: 'https://www.open-std.org/jtc1/sc22/wg14/www/standards.html',
  'React.js': 'https://react.dev/learn',
  'Next.js': 'https://nextjs.org/docs',
  HTML5: 'https://developer.mozilla.org/en-US/docs/Web/HTML',
  CSS3: 'https://developer.mozilla.org/en-US/docs/Web/CSS',
  'Tailwind CSS': 'https://tailwindcss.com/docs',
  'ShadCN UI': 'https://ui.shadcn.com/docs',
  'Node.js': 'https://nodejs.org/docs/latest/api/',
  'Express.js': 'https://expressjs.com/en/5x/api.html',
  'REST APIs': 'https://developer.mozilla.org/en-US/docs/Glossary/REST',
  'Next.js API Routes':
    'https://nextjs.org/docs/pages/building-your-application/routing/api-routes',
  'Socket.IO': 'https://socket.io/docs/v4/',
  MongoDB: 'https://www.mongodb.com/docs/',
  MySQL: 'https://dev.mysql.com/doc/',
  JWT: 'https://www.rfc-editor.org/rfc/rfc7519',
  NextAuth: 'https://authjs.dev/getting-started',
  'Passport.js': 'https://www.passportjs.org/docs/',
  Zod: 'https://zod.dev/',
  Git: 'https://git-scm.com/doc',
  GitHub: 'https://docs.github.com/',
  Postman: 'https://learning.postman.com/docs/',
  Firebase: 'https://firebase.google.com/docs',
  Cloudinary: 'https://cloudinary.com/documentation',
  'VS Code': 'https://code.visualstudio.com/docs',
}

export default function ExperienceSkills() {
  return (
    <section
      id="experience"
      className="py-20 sm:py-24 border-b border-hairline"
    >
      <div className="mb-12">
        <p className="font-mono text-xs uppercase tracking-widest text-heritage-red mb-3">
          04 / Experience &amp; Stack
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-charcoal">
          <RevealLine>Under the hood.</RevealLine>
        </h2>
      </div>

      {/* Experience */}
      <div className="mb-14 space-y-4">
        {EXPERIENCE.map((exp) => (
          <RevealBlock key={exp.company}>
            <div className="group relative overflow-hidden rounded-3xl border border-hairline bg-surface p-6 transition-colors hover:border-heritage-red/50 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-1 heritage-stripe opacity-80"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-heritage-red/10 blur-3xl transition-opacity group-hover:bg-heritage-red/15"
              />

              <div className="relative grid gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(240px,0.75fr)] lg:items-center">
                <div>
                  <div className="mb-5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-heritage-red">
                    <Briefcase className="h-3.5 w-3.5" />
                    <span>Internship</span>
                    <span className="text-steel">/</span>
                    <span className="text-steel">01</span>
                  </div>

                  <h3 className="font-display text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
                    {exp.company}
                  </h3>
                  <p className="mt-1 font-medium text-graphite">{exp.role}</p>

                  <ul className="mt-6 space-y-3">
                    {exp.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-3 text-sm leading-relaxed text-graphite"
                      >
                        <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-heritage-red shadow-[0_0_10px_rgba(224,67,50,0.45)]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-hairline bg-canvas/50 p-5 sm:p-6">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl border border-hairline bg-surface/70 p-3">
                      <div className="mb-2 flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-widest text-steel">
                        <CalendarDays className="h-3.5 w-3.5 text-tach-amber" />
                        Period
                      </div>
                      <p className="text-xs font-medium text-charcoal">{exp.period}</p>
                    </div>
                    <div className="rounded-xl border border-hairline bg-surface/70 p-3">
                      <div className="mb-2 flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-widest text-steel">
                        <MapPin className="h-3.5 w-3.5 text-tach-amber" />
                        Mode
                      </div>
                      <p className="text-xs font-medium text-charcoal">{exp.mode}</p>
                    </div>
                  </div>

                  <div className="mt-5">
                    <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-steel">
                      Core stack
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {exp.techStack.map((tech) => (
                        <a
                          key={tech}
                          href={TECH_DOCS[tech]}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${tech} official documentation (opens in a new tab)`}
                          className="rounded-lg border border-hairline bg-subtle px-2.5 py-1.5 font-mono text-[10px] text-charcoal/90 transition-colors hover:border-heritage-red/60 hover:text-charcoal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heritage-red"
                        >
                          {tech}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </RevealBlock>
        ))}
      </div>

      {/* 6-Gear Technical Skills Grid */}
      <div>
        <div className="flex items-center gap-2 mb-6">
          <Cpu className="w-5 h-5 text-heritage-red" />
          <h3 className="font-display text-2xl font-extrabold tracking-tight text-charcoal sm:text-3xl">
            Technical Stack
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, idx) => (
            <RevealBlock key={group.title} delay={idx * 0.05}>
              <Tilt3DCard
                intensity={8}
                className="min-h-[220px] rounded-2xl border border-hairline bg-surface p-6 transition-colors hover:border-heritage-red/50 sm:p-7"
              >
                <div className="mb-5 flex items-center justify-between">
                  <h3 className="font-display text-lg font-semibold text-charcoal">
                    {group.title}
                  </h3>
                  <span className="rounded bg-subtle px-2.5 py-1 font-mono text-xs font-bold text-tach-amber">
                    {group.gear}
                  </span>
                </div>

                <div className="mb-5 h-1.5 w-full overflow-hidden rounded-full bg-subtle">
                  <div
                    role="img"
                    aria-label={`${group.title} level: ${group.level}%`}
                    className="h-full rounded-full heritage-stripe transition-[width] duration-700"
                    style={{ width: `${group.level}%` }}
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => {
                    const logo = TECH_LOGOS[item]
                    return (
                      <a
                        key={item}
                        href={TECH_DOCS[item]}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${item} official documentation (opens in a new tab)`}
                        className="inline-flex items-center gap-2 rounded-md border border-hairline bg-subtle px-3 py-1.5 font-mono text-xs text-charcoal/90 transition-colors hover:border-heritage-red/60 hover:text-charcoal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heritage-red"
                      >
                        <span
                          aria-hidden="true"
                          className="flex h-5 min-w-5 items-center justify-center rounded-sm bg-canvas px-1 text-[9px] font-bold leading-none"
                          style={{ color: logo.color }}
                        >
                          {logo.mark}
                        </span>
                        {item}
                      </a>
                    )
                  })}
                </div>
              </Tilt3DCard>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  )
}
