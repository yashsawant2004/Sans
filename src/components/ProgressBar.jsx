import { motion } from 'motion/react'
import { chapters } from '../data/messages.js'

/** Chapter markers on a strip of tape that fills as the pages turn. */
export default function ProgressBar({ page, busy, onSelect }) {
  const ratio = page / (chapters.length - 1)
  return (
    <div className="min-w-0 flex-1 sm:max-w-md">
      <p className="truncate text-center text-xs font-bold text-brown-deep sm:text-sm">
        Page {page + 1} of {chapters.length}
        <span className="mx-1.5">·</span>
        <span className="font-hand text-base leading-none sm:text-lg">{chapters[page].label}</span>
      </p>
      <div className="relative">
        <span aria-hidden="true" className="absolute top-1/2 right-4 left-4 h-1.5 -translate-y-1/2 bg-beige">
          <motion.span
            className="tape-stripe block h-full w-full"
            style={{ originX: 0 }}
            initial={false}
            animate={{ scaleX: ratio }}
            transition={{ duration: 0.7, ease: 'easeInOut' }}
          />
        </span>
        <ol className="relative flex justify-between">
          {chapters.map((c, i) => (
            <li key={c.id} className="flex min-w-0 flex-1 justify-center first:justify-start last:justify-end">
              <button
                type="button"
                title={c.label}
                aria-label={`Go to page ${i + 1}: ${c.label}`}
                aria-current={i === page ? 'page' : undefined}
                aria-disabled={busy}
                onClick={() => onSelect(i)}
                className="group grid h-8 w-full max-w-8 place-items-center"
              >
                <span
                  className={`block rotate-45 border-2 transition-all duration-300 group-hover:scale-125 ${
                    i === page
                      ? 'size-4 border-rose-deep bg-rose-deep'
                      : i < page
                        ? 'size-3 border-rose-deep bg-rose'
                        : 'size-3 border-muted bg-paper'
                  }`}
                />
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
