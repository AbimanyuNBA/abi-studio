import { nav } from '../data.js'
import { pad, useActiveSection } from '../hooks.jsx'

const IDS = ['top', ...nav.map((n) => n.id)]

/** Pemutar media mini di pojok: ⏮ [02]/[04] ⏭ untuk lompat antar-section. */
export default function Player() {
  const active = useActiveSection(IDS)
  const total = IDS.length - 1

  const go = (i) => {
    const id = IDS[Math.max(0, Math.min(total, i))]
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div
      className="fixed bottom-4 right-4 z-[100] flex items-center gap-3 border border-ink bg-paper px-3 py-2 font-mono text-[11px] shadow-[4px_4px_0_var(--color-sage)] sm:bottom-6 sm:right-6"
      role="group"
      aria-label="Section player"
    >
      <button onClick={() => go(active - 1)} aria-label="Previous section" className="text-base leading-none hover:opacity-50">
        ⏮
      </button>
      <span aria-live="polite">
        [{pad(active)}]/[{pad(total)}]
      </span>
      <button onClick={() => go(active + 1)} aria-label="Next section" className="text-base leading-none hover:opacity-50">
        ⏭
      </button>
    </div>
  )
}
