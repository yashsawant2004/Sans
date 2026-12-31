import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Flower, Heart, PressedFlowers, Star } from './Doodles.jsx'
import Tape from './Tape.jsx'
import UnfoldingPaper from './UnfoldingPaper.jsx'
import { secret } from '../data/messages.js'

/**
 * The hidden ending: the book closes, a folded note slips out from between
 * the pages, and the note unfolds.
 */
export default function SecretNote({ onReopen }) {
  const reduced = useReducedMotion()
  const [phase, setPhase] = useState('closing') // closing > sliding > note
  const noteRef = useRef(null)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    const at = reduced ? [50, 600] : [1250, 2650]
    const timers = [setTimeout(() => setPhase('sliding'), at[0]), setTimeout(() => setPhase('note'), at[1])]
    return () => timers.forEach(clearTimeout)
  }, [reduced])

  useEffect(() => {
    if (phase === 'note') noteRef.current?.focus({ preventScroll: true })
  }, [phase])

  return (
    <main className="relative grid min-h-dvh place-items-center overflow-hidden px-4 py-20">
      <h1 className="sr-only">A hidden note for Sans</h1>

      {phase !== 'note' && (
        <motion.div
          aria-hidden="true"
          className="relative h-80 w-60 sm:h-96 sm:w-72"
          style={{ perspective: 1500 }}
          initial={{ opacity: 0, scale: 1.25 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <div className="lifted absolute inset-0 rounded-r-lg bg-muted" />
          <div className="scrap absolute inset-y-2 right-2 left-1 rounded-r border-r-4 border-double border-beige" />
          <motion.div
            className="scrap lifted absolute inset-x-8 top-8 h-36"
            initial={false}
            animate={phase === 'sliding' ? { y: -140, rotate: -4 } : { y: 0, rotate: 0 }}
            transition={{ duration: 1, ease: [0.3, 0, 0.2, 1] }}
          >
            <Heart filled className="mx-auto mt-5 w-9 text-rose" />
          </motion.div>
          {/* front cover, hinged on the spine */}
          <motion.div
            className="absolute inset-0"
            style={{ originX: 0, transformStyle: 'preserve-3d' }}
            initial={{ rotateY: reduced ? 0 : -165 }}
            animate={{ rotateY: 0 }}
            transition={{ delay: 0.15, duration: 1, ease: [0.45, 0.05, 0.3, 1] }}
          >
            <div className="face lifted grid place-items-center rounded-r-lg bg-rose">
              <span className="binding absolute inset-y-0 left-0 w-7" />
              <span className="scrap lifted relative ml-6 w-40 -rotate-2 px-3 py-5 text-center font-display text-2xl leading-tight font-medium italic">
                <Tape kind="gingham" rotate={-4} className="-top-3 left-10 w-20" />
                {secret.coverTitle}
              </span>
              <Flower className="absolute right-4 bottom-5 w-12" petal="#fffdf8" />
            </div>
            <div className="face scrap rounded-l-lg" style={{ transform: 'rotateY(180deg)' }} />
          </motion.div>
        </motion.div>
      )}

      {phase === 'note' && (
        <motion.div
          className="relative w-full max-w-lg"
          initial={{ y: -40, scale: 0.75, rotate: -4 }}
          animate={{ y: 0, scale: 1, rotate: -0.8 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <Star filled className="drift absolute -top-10 left-2 w-8 text-gold" />
          <Heart filled className="drift absolute -top-8 right-6 w-6 text-muted" style={{ '--t': '7s' }} />
          <div ref={noteRef} tabIndex={-1} role="group" aria-label="Hidden note" className="relative outline-none">
            <UnfoldingPaper
              sectionClass="scrap"
              className="font-hand text-[1.6rem] leading-[1.25] font-medium sm:text-3xl"
              folds={secret.folds.map((paragraphs, f) => (
                <div key={f} className="px-6 py-6 sm:px-11">
                  {paragraphs.map((text, p) => (
                    <p key={text} className={p > 0 ? 'mt-5 text-[1.25em] font-bold text-rose-deep' : 'text-pretty'}>
                      {text}
                    </p>
                  ))}
                </div>
              ))}
            />
            <motion.div
              className="absolute -right-3 -bottom-8 z-10 w-16 sm:w-24"
              initial={{ opacity: 0, rotate: 12 }}
              animate={{ opacity: 1, rotate: 24 }}
              transition={{ delay: 1.5, duration: 0.5 }}
            >
              <PressedFlowers className="w-full" />
            </motion.div>
          </div>
          <motion.footer className="mt-10 text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8, duration: 0.6 }}>
            <p className="font-hand text-2xl font-bold text-brown-deep">{secret.footer}</p>
            <button type="button" onClick={onReopen} className="mt-3 min-h-11 px-3 text-sm text-brown-deep underline underline-offset-4 hover:text-rose-deep">
              {secret.reopen}
            </button>
          </motion.footer>
        </motion.div>
      )}
    </main>
  )
}
