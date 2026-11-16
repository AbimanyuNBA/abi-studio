import { Reveal } from '../hooks.jsx'
import { site, socials } from '../data.js'

export default function Footer() {
  return (
    <footer id="contact" className="shell scroll-mt-12 pb-28 pt-40">
      <div className="border-t border-sage pt-6">
        <div className="grid grid-cols-12 gap-x-4 gap-y-10">
          <div className="col-span-12 md:col-span-3">
            <p className="label text-ink">[Contact]</p>
          </div>

          <Reveal className="col-span-12 md:col-span-9">
            <p className="font-display text-[clamp(3.4rem,11vw,10rem)] leading-[0.88] tracking-[-0.02em]">
              <em className="script">Let’s talk</em>
              <br />
              SAY&nbsp;HELLO
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-8 inline-block break-all border-b border-ink pb-1 font-display text-[clamp(1.6rem,3vw,2.8rem)] leading-none transition-opacity hover:opacity-60"
            >
              {site.email}
            </a>
          </Reveal>
        </div>

        <div className="mt-24 grid grid-cols-12 gap-x-4 gap-y-10 text-[13px]">
          <div className="col-span-6 md:col-span-3 md:col-start-4">
            <p className="label mb-3">[Elsewhere]</p>
            <ul className="space-y-1">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="hover:underline">
                    {s.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-6 md:col-span-3">
            <p className="label mb-3">[Based]</p>
            <p>{site.location}</p>
          </div>
          <div className="col-span-12 md:col-span-3">
            <p className="label mb-3">[FYI]</p>
            <p className="text-ink/70">Set in Instrument Serif, Pinyon Script &amp; Inter. Built with React and Tailwind.</p>
          </div>
        </div>

        <div className="mt-16 flex items-center justify-between border-t border-sage pt-4">
          <span className="label">
            © {site.year} {site.name}
          </span>
          <a href="#top" className="label inline-flex items-center gap-2 text-ink hover:opacity-60">
            Back to top <span className="inline-block -rotate-90 text-base">⏭</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
