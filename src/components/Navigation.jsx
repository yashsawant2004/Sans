import { useEffect } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import ProgressBar from './ProgressBar.jsx'

const arrow =
  'inline-flex h-11 min-w-11 shrink-0 items-center justify-center gap-2 rounded-[4px_7px_5px_8px] border border-muted bg-paper px-2.5 text-sm font-bold text-rose-deep transition-colors hover:bg-blush disabled:border-beige disabled:text-brown disabled:opacity-55 disabled:hover:bg-paper sm:px-4'

export default function Navigation({ page, busy, isFirst, isLast, onNext, onPrevious, onSelect }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
      if (e.key === 'ArrowRight') onNext()
      if (e.key === 'ArrowLeft') onPrevious()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onNext, onPrevious])

  return (
    <nav
      aria-label="Scrapbook pages"
      className="scrap fixed inset-x-0 bottom-0 z-40 border-t-2 border-dashed border-rose pr-2 pb-[env(safe-area-inset-bottom)] pl-15 shadow-[0_-6px_16px_-10px_rgb(81_67_62/0.45)] sm:px-6"
    >
      <div className="mx-auto flex h-[calc(4.5rem-2px)] max-w-5xl items-center justify-between gap-2 sm:gap-6">
        <button type="button" className={arrow} disabled={isFirst} aria-disabled={busy} aria-label="Previous page" onClick={onPrevious}>
          <ArrowLeft aria-hidden="true" className="size-5" />
          <span className="hidden sm:inline">Previous page</span>
        </button>
        <ProgressBar page={page} busy={busy} onSelect={onSelect} />
        <button type="button" className={arrow} disabled={isLast} aria-disabled={busy} aria-label="Next page" onClick={onNext}>
          <span className="hidden sm:inline">Next page</span>
          <ArrowRight aria-hidden="true" className="size-5" />
        </button>
      </div>
    </nav>
  )
}
