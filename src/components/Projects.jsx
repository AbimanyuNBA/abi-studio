import { useMemo, useState } from 'react'
import Img from './Img.jsx'
import SectionHeader from './SectionHeader.jsx'
import { Reveal, pad } from '../hooks.jsx'
import { projects } from '../data.js'

const PHASES = ['All', 'SMK', 'Kuliah', 'Work']

function Line({ label, children }) {
  return (
    <div className="grid grid-cols-12 gap-3 border-t border-sage py-3">
      <dt className="label col-span-4 sm:col-span-3">[{label}]</dt>
      <dd className="col-span-8 text-[13.5px] leading-relaxed sm:col-span-9">{children}</dd>
    </div>
  )
}

function Case({ p, n, flip }) {
  return (
    <article className="grid grid-cols-12 items-start gap-x-6 gap-y-8 border-t border-sage py-14 md:py-20">
      <Reveal className={`col-span-12 md:col-span-5 ${flip ? 'md:order-2 md:col-start-8' : 'md:col-start-1'}`}>
        <div className="print book">
          <Img src={p.image} alt={p.title} ratio="4/5" label={p.phase} />
        </div>
        <div className="mt-3 flex justify-between">
          <span className="label">[{pad(n)}]</span>
          <span className="label">{p.year}</span>
        </div>
      </Reveal>

      <Reveal
        delay={100}
        className={`col-span-12 md:col-span-6 ${flip ? 'md:order-1 md:col-start-1' : 'md:col-start-7'}`}
      >
        <p className="mb-4 flex items-center gap-3">
          <span className="tag" data-on="true">
            [{p.phase}]
          </span>
          <span className="label">{p.stack.join(' · ')}</span>
        </p>
        <h3 className="mb-8 font-display text-[clamp(2.6rem,5vw,5rem)] leading-[0.95] tracking-[-0.015em]">{p.title}</h3>

        <dl>
          <Line label="Context">{p.context}</Line>
          <Line label="Deliverables">
            <ul className="space-y-0.5">
              {p.deliverables.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </Line>
          <Line label="Concept">{p.concept}</Line>
          <div className="border-b border-sage">
            <Line label="Goal">{p.goal}</Line>
          </div>
        </dl>

        {(p.links?.live || p.links?.repo) && (
          <p className="mt-6 flex gap-3">
            {p.links.live && (
              <a href={p.links.live} target="_blank" rel="noreferrer" className="tag">
                [Live ↗]
              </a>
            )}
            {p.links.repo && (
              <a href={p.links.repo} target="_blank" rel="noreferrer" className="tag">
                [Repo ↗]
              </a>
            )}
          </p>
        )}
      </Reveal>
    </article>
  )
}

export default function Projects() {
  const [phase, setPhase] = useState('All')
  const list = useMemo(() => (phase === 'All' ? projects : projects.filter((p) => p.phase === phase)), [phase])
  const count = (ph) => (ph === 'All' ? projects.length : projects.filter((p) => p.phase === ph).length)

  return (
    <section id="projects" className="shell scroll-mt-12 pt-36">
      <SectionHeader
        no="04"
        label="Projects"
        aside="An archive from vocational school to university to client work — each told as a short case study."
      >
        Project <em className="script">archive</em>
      </SectionHeader>

      <div className="mb-2 flex flex-wrap items-center gap-2">
        <span className="label mr-2">[Phase]</span>
        {PHASES.map((ph) => (
          <button key={ph} className="tag" data-on={phase === ph} onClick={() => setPhase(ph)}>
            [{ph}] <span className="opacity-60">{pad(count(ph))}</span>
          </button>
        ))}
      </div>

      <div key={phase}>
        {list.length === 0 ? (
          <p className="label border-t border-sage py-16">[FYI] Nothing here yet.</p>
        ) : (
          list.map((p, i) => <Case key={p.id} p={p} n={i + 1} flip={i % 2 === 1} />)
        )}
      </div>
    </section>
  )
}
