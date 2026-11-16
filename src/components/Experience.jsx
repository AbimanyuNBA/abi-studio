import SectionHeader from './SectionHeader.jsx'
import { Reveal, pad } from '../hooks.jsx'
import { experience } from '../data.js'

export default function Experience() {
  return (
    <section id="experience" className="shell scroll-mt-12 pt-36">
      <SectionHeader
        no="03"
        label="Experience"
        aside="Professional, part-time and freelance work — what I did, and what I was trusted with."
      >
        Work &amp; <em className="script">practice</em>
      </SectionHeader>

      <div className="border-b border-sage">
        {experience.map((x, i) => (
          <Reveal
            key={x.role + i}
            delay={i * 80}
            className="xp-row grid grid-cols-12 gap-x-4 gap-y-4 border-t border-sage px-0 py-8 md:px-3"
          >
            <div className="col-span-6 md:col-span-2">
              <p className="label">[{pad(i + 1)}]</p>
              <p className="label mt-1">{x.period}</p>
            </div>

            <div className="order-3 col-span-12 md:order-none md:col-span-4">
              <h3 className="font-display text-[clamp(2rem,3.4vw,3.2rem)] leading-[1] tracking-[-0.01em]">{x.role}</h3>
              <p className="mt-2 text-[13px] opacity-70">{x.org}</p>
            </div>

            <ul className="order-4 col-span-12 space-y-2 text-[13px] leading-relaxed md:order-none md:col-span-4">
              {x.points.map((p) => (
                <li key={p} className="flex gap-3">
                  <span className="label mt-[3px]">—</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>

            <div className="col-span-6 text-right md:col-span-2">
              <span className="tag">[{x.type}]</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
