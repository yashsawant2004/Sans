import { motion, useIsPresent, useReducedMotion } from 'motion/react'

const EASE = [0.45, 0.05, 0.25, 1]

// Pages are hinged on the binding. Going forward, the old page lifts away and
// uncovers the new one; going back, the earlier page falls into place on top.
const turn = {
  enter: (dir) => (dir > 0 ? { rotateY: 0, zIndex: 1 } : { rotateY: -108, zIndex: 3 }),
  rest: { rotateY: 0, opacity: 1, zIndex: 2, transition: { duration: 0.85, ease: EASE, zIndex: { duration: 0 } } },
  exit: (dir) =>
    dir > 0
      ? { rotateY: -108, zIndex: 3, transition: { duration: 0.85, ease: EASE, zIndex: { duration: 0 } } }
      : // The barely-there fade keeps this page mounted until the one above has landed.
        { opacity: 0.98, zIndex: 1, transition: { duration: 0.85, zIndex: { duration: 0 } } },
}

const fade = {
  enter: { opacity: 0 },
  rest: { opacity: 1, transition: { duration: 0.25 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
}

export default function ScrapbookPage({ direction, labelledBy, paper = '', children }) {
  const present = useIsPresent()
  const reduced = useReducedMotion()

  return (
    <motion.section
      aria-labelledby={labelledBy}
      inert={!present}
      custom={direction}
      variants={reduced ? fade : turn}
      initial="enter"
      animate="rest"
      exit="exit"
      style={{ originX: 0, backfaceVisibility: 'hidden' }}
      className={`sheet ${paper} relative col-start-1 row-start-1 flex min-h-[calc(100dvh-var(--nav-h)-1.25rem)] min-w-0 rounded-r-lg rounded-l-sm md:min-h-[calc(100dvh-var(--nav-h)-3rem)]`}
    >
      <span aria-hidden="true" className="binding absolute inset-y-0 left-0 w-4 rounded-l-sm md:w-9" />
      <div className="flex w-full min-w-0 flex-col py-7 pr-4 pl-8 sm:pr-8 sm:pl-12 md:py-10 md:pr-12 md:pl-20">
        {children}
      </div>
    </motion.section>
  )
}
