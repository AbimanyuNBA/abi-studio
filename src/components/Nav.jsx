import { useEffect, useState } from 'react'
import { nav, site } from '../data.js'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [time, setTime] = useState('')

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: site.timezone,
    })
    const tick = () => setTime(fmt.format(new Date()))
    tick()
    const t = setInterval(tick, 15000)
    return () => clearInterval(t)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-[100] border-b border-sage bg-paper/85 backdrop-blur-sm">
      <div className="shell flex h-12 items-center justify-between">
        <a href="#top" className="label text-ink">
          [{site.shortName}]
        </a>

        <nav className="hidden gap-8 md:flex" aria-label="Primary">
          {nav.map((n) => (
            <a key={n.id} href={`#${n.id}`} className="label transition-colors hover:text-ink">
              [{n.no}] {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <span className="label hidden sm:inline">
            JKT {time} <span className="rec-dot text-ink">●</span>
          </span>
          <button
            className="label text-ink md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Toggle menu"
          >
            [{open ? 'Close' : 'Menu'}]
          </button>
        </div>
      </div>

      {open && (
        <nav className="shell flex flex-col gap-3 border-t border-sage bg-paper py-4 md:hidden" aria-label="Mobile">
          {nav.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              onClick={() => setOpen(false)}
              className="font-display text-3xl leading-none"
            >
              <span className="label mr-3">[{n.no}]</span>
              {n.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
