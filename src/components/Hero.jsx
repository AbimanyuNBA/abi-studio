import { useEffect, useState } from 'react'
import { hero, site } from '../data.js'

function useTimecode() {
  const [s, setS] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setS((v) => v + 1), 1000)
    return () => clearInterval(t)
  }, [])
  const p = (n) => String(n).padStart(2, '0')
  return `${p(Math.floor(s / 3600))}:${p(Math.floor((s % 3600) / 60))}:${p(s % 60)}`
}

export default function Hero() {
  const tc = useTimecode()

  return (
    <section id="top" className="shell pt-[3.75rem] sm:pt-[4.25rem]">
      <div className="crt-bezel">
        <div className="crt-screen">
          {/* Foto latar blur — jika file belum ada, gradasi fallback yang tampil */}
          <div
            className="crt-photo"
            style={{ backgroundImage: `url(${hero.image}), var(--hero-fallback)` }}
            aria-hidden
          />
          <div className="crt-track" aria-hidden />

          <div className="crt-content">
            {/* OSD ala VHS */}
            <div className="absolute inset-x-0 top-0 flex justify-between px-[clamp(18px,4.2cqw,64px)] pt-[clamp(12px,2.4cqw,34px)] font-mono text-[10px] tracking-wider text-[#fbfaf5]/90 sm:text-[11px]">
              <span>▶ PLAY&nbsp;&nbsp;SP</span>
              <span>
                <span className="rec-dot">●</span> REC {tc}
              </span>
            </div>

            <h1 className="hero-title">
              <span className="hero-script">{hero.script}</span>
              <span className="hero-display">
                {hero.lineA}
                <span className="ml-[0.1em]">{hero.lineB}</span>
              </span>
            </h1>

            <div className="hero-meta grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-4">
              <div className="flex flex-col justify-between gap-5">
                <p>
                  {hero.welcome[0]}
                  <br />
                  {hero.welcome[1]}
                </p>
                <p>{hero.version}</p>
              </div>

              <div>
                <p>[About]</p>
                <ul className="mt-3 space-y-0.5 md:mt-5">
                  <li>
                    <a href={site.resume} target="_blank" rel="noreferrer" className="hover:underline">
                      Resume
                    </a>
                  </li>
                  <li>
                    <a href="#projects" className="hover:underline">
                      Projects
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <p>[By]</p>
                <p className="mt-3 md:mt-5">
                  {site.name.split(' ').slice(0, 2).join(' ')} ({'Abi'})
                  <br />
                  <a href={`mailto:${site.email}`} className="break-all hover:underline">
                    {site.email}
                  </a>
                </p>
              </div>

              <div className="md:text-left">
                <a href="#about" className="inline-block hover:opacity-80" aria-label="Skip to About">
                  <span className="text-[1.3em] leading-none">⏭</span>
                  <br />
                  {hero.status}
                  <br />
                  {site.year}
                </a>
              </div>
            </div>
          </div>

          <div className="crt-lines" aria-hidden />
          <div className="crt-grain" aria-hidden />
          <div className="crt-vignette" aria-hidden />
        </div>
      </div>
    </section>
  )
}
