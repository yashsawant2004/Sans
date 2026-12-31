import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import Envelope from '../components/Envelope.jsx'
import { Flower, Heart, PressedFlowers } from '../components/Doodles.jsx'
import PageHeading from '../components/PageHeading.jsx'
import Tape from '../components/Tape.jsx'
import UnfoldingPaper, { unfoldTime } from '../components/UnfoldingPaper.jsx'
import { letter } from '../data/messages.js'

const WORD_MS = 36 // keep in step with .ink in index.css

/** Splits the letter into words, numbered in reading order across all folds. */
function useInkedFolds() {
  return useMemo(() => {
    let i = Math.round((unfoldTime(letter.folds.length) * 1000) / WORD_MS / 2)
    const folds = letter.folds.map((paragraphs) =>
      paragraphs.map((text) => text.split(' ').map((word) => ({ word, i: i++ }))),
    )
    return { folds, signatureAt: i + 6, total: (i + 6) * WORD_MS + 500 }
  }, [])
}

function LetterPaper({ read, onRead }) {
  const { folds, signatureAt, total } = useInkedFolds()
  const startedRead = useRef(read).current
  const heading = useRef(null)

  useEffect(() => {
    if (read) return
    heading.current?.focus({ preventScroll: true })
    const timer = setTimeout(onRead, total)
    return () => clearTimeout(timer)
  }, [read, onRead, total])

  const pages = folds.map((paragraphs, f) => (
    <div key={f} className={`px-5 sm:px-12 ${f === 0 ? 'pt-10' : 'pt-4'} ${f === folds.length - 1 ? 'pb-9' : 'pb-4'}`}>
      {paragraphs.map((words, p) => (
        <p key={p} className={`mb-4 text-pretty last:mb-0 ${f === 0 && p === 0 ? 'text-[1.9rem] font-bold sm:text-4xl' : ''}`}>
          {words.map(({ word, i }) => (
            <span key={i} className="ink" style={{ '--i': i }}>
              {word}{' '}
            </span>
          ))}
        </p>
      ))}
      {f === folds.length - 1 && (
        <p className="ink mt-6 text-right text-[1.9rem] font-bold text-rose-deep" style={{ '--i': signatureAt }}>
          {letter.signature}
        </p>
      )}
    </div>
  ))

  return (
    <div className="relative mx-auto w-full max-w-2xl">
      <div className="mb-3 flex min-h-11 justify-end">
        {!read && (
          <button type="button" className="link-hand" onClick={onRead}>
            {letter.skip}
          </button>
        )}
      </div>
      <div ref={heading} tabIndex={-1} role="group" aria-label="Letter" className="relative outline-none">
        <Tape kind="stripe" rotate={-4} className="-top-3 left-8 z-10" />
        <UnfoldingPaper
          instant={startedRead}
          folds={pages}
          sectionClass="scrap"
          className={`font-hand text-[1.45rem] leading-[1.32] font-medium sm:text-[1.7rem] ${read ? 'ink-done' : ''}`}
        />
        <Flower className="absolute -right-2 -bottom-4 z-10 w-14 rotate-12 max-sm:w-10" />
      </div>
    </div>
  )
}

/** `status` is 'sealed' | 'open' | 'read' and is kept in App. */
export default function PersonalLetter({ status, onOpen, onRead, setLock }) {
  const reduced = useReducedMotion()
  const [flapUp, setFlapUp] = useState(false)

  useEffect(() => {
    if (!flapUp) return
    setLock(true)
    const timer = setTimeout(
      () => {
        setLock(false)
        onOpen()
      },
      reduced ? 150 : 1350,
    )
    return () => {
      clearTimeout(timer)
      setLock(false)
    }
  }, [flapUp, onOpen, setLock, reduced])

  return (
    <>
      <PageHeading id="letter-title" className="mx-auto max-w-3xl text-center [&>svg]:mx-auto">
        {letter.title}
      </PageHeading>

      <AnimatePresence mode="wait" initial={false}>
        {status === 'sealed' ? (
          <motion.div
            key="envelope"
            className="relative flex flex-1 flex-col items-center justify-center pt-28 pb-6"
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.25 }}
          >
            <div aria-hidden="true" className="airmail absolute inset-x-0 top-8 h-3 opacity-70" />
            <PressedFlowers className="absolute bottom-0 left-0 hidden w-32 -rotate-12 lg:block" />
            <Heart className="absolute right-[12%] bottom-[20%] hidden w-10 rotate-12 text-rose lg:block" />
            <button
              type="button"
              onClick={() => setFlapUp(true)}
              aria-label={letter.open}
              className="block w-[min(24rem,78vw)] -rotate-2 transition-transform duration-300 hover:rotate-0"
            >
              <Envelope open={flapUp} label={letter.envelopeLabel}>
                <motion.span
                  className="scrap ruled lifted absolute inset-x-[7%] top-[6%] block h-[88%]"
                  initial={false}
                  animate={{ y: flapUp ? '-62%' : '0%' }}
                  transition={{ delay: 0.5, duration: 0.65, ease: [0.3, 0, 0.2, 1] }}
                />
              </Envelope>
            </button>
            <button type="button" className="btn mt-9" aria-disabled={flapUp} onClick={() => setFlapUp(true)}>
              {letter.open}
            </button>
          </motion.div>
        ) : (
          <motion.div key="letter" className="pt-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }}>
            <LetterPaper read={status === 'read'} onRead={onRead} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
