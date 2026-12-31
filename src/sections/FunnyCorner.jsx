import { useCallback, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Check, Download, TriangleAlert } from 'lucide-react'
import { Heart, Paperclip, Sparkle, Star } from '../components/Doodles.jsx'
import PageHeading from '../components/PageHeading.jsx'
import PaperPopup from '../components/PaperPopup.jsx'
import Tape from '../components/Tape.jsx'
import { torn } from '../lib/torn.js'
import { funny } from '../data/messages.js'

const reveal = { initial: { opacity: 0, y: 6 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.3, delay: 0.25 } }

/** Shared behaviour: the action button is swapped for its punchline once pressed. */
function Punchline({ done, action, result, onRun, className = '' }) {
  return (
    <div className={`min-h-11 ${className}`} aria-live="polite">
      {done ? (
        <motion.p {...reveal} className="pt-1.5 font-hand text-[1.45rem] leading-tight font-bold text-rose-deep">
          {result}
        </motion.p>
      ) : (
        <button type="button" className="link-hand" onClick={onRun}>
          {action}
        </button>
      )}
    </div>
  )
}

function WarningSign({ done, onRun }) {
  const { label, text, action, mapStart, mapEnd } = funny.warning
  return (
    <div className="lifted bg-butter p-1.5">
      <div className="border-2 border-ink/70 p-4 sm:p-5">
        <p className="text-lg leading-snug sm:text-xl">
          <strong className="mb-1 flex items-center gap-2 font-display text-2xl font-bold sm:text-3xl">
            <TriangleAlert aria-hidden="true" className="size-8 text-rose-deep" /> {label}
          </strong>
          {text}
        </p>
        <div className="mt-2 min-h-24">
          {done ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="font-hand text-xl leading-none font-bold text-rose-deep">
              <span>{mapStart}</span>
              <svg viewBox="0 0 300 70" fill="none" className="w-full" aria-hidden="true">
                <motion.path
                  d="M8 6C30 60 60 60 66 30S30 6 50 40s70 30 76-4-34-20-20 12 60 14 74-14 40-30 40 0-40 34-20 32 40-50 62-30 10 24 24 30"
                  stroke="#96505b"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.6, ease: 'easeInOut' }}
                />
              </svg>
              <span className="block text-right">{mapEnd}</span>
            </motion.div>
          ) : (
            <button type="button" className="link-hand" onClick={onRun}>
              {action}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

function SideEffects({ done, onRun }) {
  const { label, items, action, result } = funny.sideEffects
  return (
    <div className="cut-shadow">
      <div className="scrap px-5 pt-6 pb-7 sm:px-6" style={{ clipPath: torn(23) }}>
        <h2 className="border-b-2 border-dashed border-rose pb-2 font-display text-xl leading-tight font-bold">{label}</h2>
        <ul className="mt-3 space-y-2">
          {items.map((item, i) => (
            <li key={item} className="flex items-center gap-3 text-lg">
              <span aria-hidden="true" className="grid size-6 shrink-0 place-items-center rounded-[3px_5px_3px_6px] border-2 border-muted">
                {done && (
                  <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.18, duration: 0.2 }}>
                    <Check strokeWidth={3.5} className="size-5 text-rose-deep" />
                  </motion.span>
                )}
              </span>
              {item}
            </li>
          ))}
        </ul>
        <Punchline done={done} action={action} result={result} onRun={onRun} className="mt-2" />
      </div>
    </div>
  )
}

function StatusUpdate({ done, onRun }) {
  const { label, text, action, result } = funny.status
  return (
    <div className="lifted rounded-xl border-2 border-ink/60 bg-paper p-4">
      <div className="flex gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-rose-deep text-paper">
          <Download aria-hidden="true" className="size-5" />
        </span>
        <p className="text-base leading-snug">
          <strong className="block font-display text-lg leading-tight font-bold">{label}</strong>
          {text}
        </p>
      </div>
      <div aria-hidden="true" className="mt-3 h-4 border-2 border-ink/50 p-0.5">
        <motion.div
          className="tape-stripe h-full"
          style={{ originX: 0 }}
          initial={false}
          animate={{ scaleX: done ? 1 : 0.12 }}
          transition={{ duration: 0.9, ease: 'easeInOut' }}
        />
      </div>
      <Punchline done={done} action={action} result={result} onRun={onRun} />
    </div>
  )
}

function Complaint({ done, onRun }) {
  const { label, text, action, stamp, result } = funny.complaint
  return (
    <div className="scrap ruled lifted relative overflow-hidden px-5 pt-5 pb-3 max-sm:pb-14" style={{ '--line': '2.25rem' }}>
      <h2 className="font-display text-xl font-bold">{label}</h2>
      <p className="mt-1 max-w-72 font-hand text-[1.8rem] leading-9 font-medium">{text}</p>
      <Punchline done={done} action={action} result={result} onRun={onRun} />
      {done && (
        <motion.span
          className="absolute right-3 bottom-4 border-3 max-sm:text-base sm:top-3 sm:bottom-auto border-rose-deep px-2 py-0.5 text-lg font-bold tracking-wider text-rose-deep uppercase"
          initial={{ scale: 2, opacity: 0, rotate: 4 }}
          animate={{ scale: 1, opacity: 0.85, rotate: 11 }}
          transition={{ duration: 0.25, ease: 'easeIn' }}
        >
          {stamp}
        </motion.span>
      )}
    </div>
  )
}

export default function FunnyCorner({ done, onRun, setLock }) {
  const [popup, setPopup] = useState(false)
  const openPopup = () => {
    setPopup(true)
    setLock(true)
  }
  const closePopup = useCallback(() => {
    setPopup(false)
    setLock(false)
  }, [setLock])

  return (
    <>
      <PageHeading id="funny-title" className="mx-auto max-w-3xl text-center [&>svg]:mx-auto">
        {funny.title}
      </PageHeading>

      <div className="mx-auto mt-9 grid w-full max-w-4xl gap-9 md:grid-cols-12 md:gap-x-10 md:gap-y-8">
        <motion.div className="relative md:col-span-7" initial={{ rotate: -4, opacity: 0 }} animate={{ rotate: -1.3, opacity: 1 }} whileHover={{ rotate: 0.4 }}>
          <Tape kind="gingham" rotate={-6} className="-top-3 left-6 z-10" />
          <WarningSign done={done.warning} onRun={() => onRun('warning')} />
        </motion.div>
        <motion.div className="relative md:col-span-5 md:mt-6" initial={{ rotate: 5, opacity: 0 }} animate={{ rotate: 1.8, opacity: 1 }} whileHover={{ rotate: 0 }} transition={{ delay: 0.08 }}>
          <Paperclip className="absolute -top-5 left-7 z-10 w-5" />
          <SideEffects done={done.sideEffects} onRun={() => onRun('sideEffects')} />
        </motion.div>
        <motion.div className="relative md:col-span-5 md:ml-3" initial={{ rotate: 4, opacity: 0 }} animate={{ rotate: 1, opacity: 1 }} whileHover={{ rotate: -0.6 }} transition={{ delay: 0.16 }}>
          <StatusUpdate done={done.status} onRun={() => onRun('status')} />
          <Sparkle className="absolute -right-3 -bottom-7 w-9 text-gold" />
        </motion.div>
        <motion.div className="relative md:col-span-7 md:-mt-2" initial={{ rotate: -4, opacity: 0 }} animate={{ rotate: -0.8, opacity: 1 }} whileHover={{ rotate: 0.5 }} transition={{ delay: 0.24 }}>
          <Tape kind="stripe" rotate={3} className="-top-3 left-1/2 z-10 -translate-x-1/2" />
          <Complaint done={done.complaint} onRun={() => onRun('complaint')} />
        </motion.div>
      </div>

      <div className="mt-10 flex items-center justify-center gap-4">
        <Star filled className="w-7 -rotate-12 text-gold" />
        <button type="button" className="btn" aria-haspopup="dialog" onClick={openPopup}>
          {funny.moreButton}
        </button>
        <Heart filled className="w-6 rotate-12 text-rose" />
      </div>

      <AnimatePresence>{popup && <PaperPopup message={funny.popup} closeLabel={funny.popupClose} onClose={closePopup} />}</AnimatePresence>
    </>
  )
}
