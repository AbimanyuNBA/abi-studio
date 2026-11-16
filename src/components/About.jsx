import Img from './Img.jsx'
import SectionHeader from './SectionHeader.jsx'
import { Reveal } from '../hooks.jsx'
import { about, site, socials } from '../data.js'

function BinderClip() {
  return (
    <svg className="binder" viewBox="0 0 140 130" aria-hidden>
      <defs>
        <linearGradient id="metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f7f7f5" />
          <stop offset="0.5" stopColor="#a9a9a6" />
          <stop offset="1" stopColor="#e9e9e6" />
        </linearGradient>
        <linearGradient id="body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2b2b2b" />
          <stop offset="1" stopColor="#0d0d0d" />
        </linearGradient>
      </defs>
      {/* kawat pegangan */}
      <path
        d="M40 62 C 8 54 6 8 42 7 L 98 7 C 134 8 132 54 100 62"
        fill="none"
        stroke="url(#metal)"
        strokeWidth="6"
        strokeLinecap="round"
      />
      {/* badan klip */}
      <path d="M8 124 L 30 56 Q 33 48 42 48 L 98 48 Q 107 48 110 56 L 132 124 Q 133 128 128 128 L 12 128 Q 7 128 8 124 Z" fill="url(#body)" />
      <path d="M30 60 L 18 120" stroke="#fff" strokeOpacity="0.14" strokeWidth="3" strokeLinecap="round" />
      <path d="M48 52 L 44 126" stroke="#fff" strokeOpacity="0.06" strokeWidth="2" />
    </svg>
  )
}

function Row({ children, right }) {
  return (
    <li className="flex items-baseline justify-between gap-4 border-t border-sage py-2.5">
      <span>{children}</span>
      {right && <span className="label shrink-0">{right}</span>}
    </li>
  )
}

export default function About() {
  return (
    <section id="about" className="shell scroll-mt-12 pt-24">
      <SectionHeader no="01" label="About">
        Hello, I’m <em className="script">Abi</em>
        <br />
        designer &amp; developer
      </SectionHeader>

      <div className="grid grid-cols-12 gap-x-4 gap-y-16">
        {/* Polaroid */}
        <Reveal className="col-span-12 flex justify-center md:col-span-4 md:justify-start md:pl-4 md:pt-10">
          <figure className="polaroid w-full">
            <BinderClip />
            <Img src={about.portrait.src} alt="Portrait of Abimanyu" ratio="4/5" label="Portrait" />
            <figcaption className="absolute inset-x-0 bottom-0 flex h-16 items-center justify-center font-script text-3xl text-ink/80">
              {about.portrait.caption}
            </figcaption>
          </figure>
        </Reveal>

        {/* Bio */}
        <div className="col-span-12 md:col-span-7 md:col-start-6">
          <Reveal as="p" className="font-display text-[clamp(1.9rem,3.6vw,3.4rem)] leading-[1.08] tracking-[-0.01em]">
            {about.lead}
          </Reveal>
          <Reveal as="p" delay={120} className="mt-8 max-w-xl text-[14px] leading-relaxed text-ink/75">
            {about.body}
          </Reveal>

          <Reveal as="dl" delay={200} className="mt-12">
            {about.facts.map(([k, v]) => (
              <div key={k} className="grid grid-cols-12 gap-4 border-t border-sage py-3">
                <dt className="label col-span-3 md:col-span-2">[{k}]</dt>
                <dd className="col-span-9 md:col-span-10">{v}</dd>
              </div>
            ))}
          </Reveal>

          <Reveal delay={260} className="mt-10 inline-flex items-center gap-3 border border-ink px-3 py-2 shadow-[4px_4px_0_var(--color-sage)]">
            <span className="label text-ink">[FYI]</span>
            <span className="text-[13px]">{about.fyi}</span>
          </Reveal>
        </div>
      </div>

      {/* Skills / Software / Education / Contact */}
      <div className="mt-28 grid grid-cols-12 gap-x-4 gap-y-14">
        <Reveal className="col-span-12 sm:col-span-6 lg:col-span-3">
          <h3 className="label mb-4 text-ink">[Skills]</h3>
          <ul>
            {about.hardSkills.map((s, i) => (
              <Row key={s} right={String(i + 1).padStart(2, '0')}>
                {s}
              </Row>
            ))}
            <li className="border-t border-sage" />
          </ul>
        </Reveal>

        <Reveal delay={80} className="col-span-12 sm:col-span-6 lg:col-span-3">
          <h3 className="label mb-4 text-ink">[Software]</h3>
          <ul>
            {about.software.map((s, i) => (
              <Row key={s} right={String(i + 1).padStart(2, '0')}>
                {s}
              </Row>
            ))}
            <li className="border-t border-sage" />
          </ul>
        </Reveal>

        <Reveal delay={160} className="col-span-12 sm:col-span-6 lg:col-span-3">
          <h3 className="label mb-4 text-ink">[Education]</h3>
          <ol>
            {about.education.map((e) => (
              <li key={e.school} className="border-t border-sage py-3">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="label">{e.period}</span>
                  <span className="tag">[{e.tag}]</span>
                </div>
                <p className="mt-2 font-display text-2xl leading-tight">{e.school}</p>
                <p className="text-ink/70">{e.detail}</p>
              </li>
            ))}
            <li className="border-t border-sage" />
          </ol>
        </Reveal>

        <Reveal delay={240} className="col-span-12 sm:col-span-6 lg:col-span-3">
          <h3 className="label mb-4 text-ink">[Contact]</h3>
          <ul>
            <Row right="↗">
              <a href={`mailto:${site.email}`} className="break-all hover:underline">
                {site.email}
              </a>
            </Row>
            {socials.map((s) => (
              <Row key={s.label} right="↗">
                <a href={s.href} target="_blank" rel="noreferrer" className="hover:underline">
                  {s.label}
                </a>
              </Row>
            ))}
            <Row right="PDF">
              <a href={site.resume} target="_blank" rel="noreferrer" className="hover:underline">
                Résumé
              </a>
            </Row>
            <li className="border-t border-sage" />
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
