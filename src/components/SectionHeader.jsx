import { Reveal } from '../hooks.jsx'

/**
 * Header section ala katalog: nomor + label di kolom kiri,
 * judul serif besar (dengan kata script) di kanan.
 */
export default function SectionHeader({ no, label, children, aside }) {
  return (
    <header className="grid grid-cols-12 gap-x-4 gap-y-6 border-t border-sage pb-12 pt-6 md:pb-16">
      <div className="col-span-12 flex items-baseline gap-4 md:col-span-3 md:block">
        <span className="label text-ink">[{no}]</span>
        <span className="label md:mt-1 md:block">[{label}]</span>
      </div>
      <Reveal as="h2" className="col-span-12 font-display text-[clamp(3.2rem,9vw,8.5rem)] leading-[0.9] tracking-[-0.02em] md:col-span-9">
        {children}
      </Reveal>
      {aside && (
        <p className="col-span-12 max-w-md text-[13px] text-ink/70 md:col-span-4 md:col-start-4">{aside}</p>
      )}
    </header>
  )
}
