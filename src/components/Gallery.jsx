import { useCallback, useEffect, useMemo, useState } from 'react'
import Img from './Img.jsx'
import SectionHeader from './SectionHeader.jsx'
import { Reveal, pad } from '../hooks.jsx'
import { gallery } from '../data.js'

// Satu item bisa punya satu kategori (category: "UI/UX")
// atau beberapa (categories: ["Competition", "UI/UX"]).
const cats = (g) => g.categories ?? [g.category]

function Lightbox({ items, index, onClose, onNav }) {
  const item = items[index]

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNav(1)
      if (e.key === 'ArrowLeft') onNav(-1)
    }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose, onNav])

  if (!item) return null

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-paper/95 p-4 backdrop-blur-md md:p-10"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div
        className="grid max-h-full w-full max-w-6xl grid-cols-12 gap-6 overflow-y-auto md:gap-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="col-span-12 md:col-span-7">
          <div className="print mx-auto max-w-[640px]">
            <Img src={item.image} alt={item.title} ratio={item.ratio} label={cats(item)[0]} />
          </div>
        </div>

        <div className="col-span-12 flex flex-col justify-between gap-8 md:col-span-5">
          <div>
            <p className="label">
              [{cats(item).join(' / ')}] · [{item.year}]
            </p>
            <h3 className="mt-3 font-display text-5xl leading-[0.95] md:text-6xl">{item.title}</h3>

            <dl className="mt-8">
              <div className="grid grid-cols-12 gap-3 border-t border-sage py-3">
                <dt className="label col-span-4">[Role]</dt>
                <dd className="col-span-8">{item.role}</dd>
              </div>
              <div className="grid grid-cols-12 gap-3 border-t border-sage py-3">
                <dt className="label col-span-4">[Concept]</dt>
                <dd className="col-span-8">{item.note}</dd>
              </div>
              {item.result && (
                <div className="grid grid-cols-12 gap-3 border-y border-sage py-3">
                  <dt className="label col-span-4">[FYI]</dt>
                  <dd className="col-span-8">{item.result}</dd>
                </div>
              )}
            </dl>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex gap-3 font-mono text-sm">
              <button onClick={() => onNav(-1)} aria-label="Previous" className="tag !px-3 !py-1 text-base">
                ⏮
              </button>
              <button onClick={() => onNav(1)} aria-label="Next" className="tag !px-3 !py-1 text-base">
                ⏭
              </button>
            </div>
            <span className="label">
              [{pad(index + 1)}]/[{pad(items.length)}]
            </span>
            <button onClick={onClose} className="tag">
              [Close]
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Gallery() {
  const categories = useMemo(() => ['All', ...new Set(gallery.flatMap(cats))], [])
  const [filter, setFilter] = useState('All')
  const [open, setOpen] = useState(null)

  const items = useMemo(
    () => (filter === 'All' ? gallery : gallery.filter((g) => cats(g).includes(filter))),
    [filter],
  )

  const close = useCallback(() => setOpen(null), [])
  const nav = useCallback(
    (d) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length)),
    [items.length],
  )

  return (
    <section id="design" className="shell scroll-mt-12 pt-36">
      <SectionHeader
        no="02"
        label="Design & Events"
        aside="Branding, interface studies, photographs — and work made for competitions, committees and events."
      >
        Selected <em className="script">works</em>
        <br />&amp; events
      </SectionHeader>

      <div className="mb-10 flex flex-wrap items-center gap-2">
        <span className="label mr-2">[Filter]</span>
        {categories.map((c) => (
          <button
            key={c}
            className="tag"
            data-on={filter === c}
            onClick={() => {
              setFilter(c)
              setOpen(null)
            }}
          >
            [{c}]
          </button>
        ))}
        <span className="label ml-auto">[{pad(items.length)}]</span>
      </div>

      <div key={filter} className="columns-1 gap-x-6 sm:columns-2 lg:columns-3">
        {items.map((g, i) => (
          <Reveal key={g.id} delay={(i % 3) * 90} className="mb-12 break-inside-avoid">
            <button className="group block w-full text-left" onClick={() => setOpen(i)} aria-label={`Open ${g.title}`}>
              <div className="print">
                <Img src={g.image} alt={g.title} ratio={g.ratio} label={cats(g)[0]} />
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-4">
                <span className="label">[{cats(g).join(' / ')}]</span>
                <span className="label">{g.year}</span>
              </div>
              <h3 className="mt-1 font-display text-[1.9rem] leading-[1.02] transition-[letter-spacing] duration-500 group-hover:tracking-[0.01em]">
                {g.title}
              </h3>
              <p className="mt-1 text-[13px] text-ink/65">{g.role}</p>
              {g.result && (
                <p className="mt-2 text-[13px]">
                  <span className="label mr-2 text-ink">[FYI]</span>
                  {g.result}
                </p>
              )}
            </button>
          </Reveal>
        ))}
      </div>

      {open !== null && <Lightbox items={items} index={open} onClose={close} onNav={nav} />}
    </section>
  )
}