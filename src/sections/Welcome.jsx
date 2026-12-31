import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import Envelope from '../components/Envelope.jsx'
import { Flower, Heart, PressedFlowers, Sparkle, Star } from '../components/Doodles.jsx'
import Tape from '../components/Tape.jsx'
import { torn } from '../lib/torn.js'
import { welcome } from '../data/messages.js'

// Doodles that float up out of the envelope once it opens.
const ESCAPEES = [
  { Shape: Star, x: -150, y: -70, c: 'w-6 text-gold' },
  { Shape: Heart, x: -118, y: -150, c: 'w-5 text-muted' },
  { Shape: Sparkle, x: 125, y: -140, c: 'w-7 text-muted' },
  { Shape: Heart, x: 156, y: -60, c: 'w-6 text-rose' },
  { Shape: Star, x: 150, y: 50, c: 'w-5 text-gold' },
]

/** `cover` is 'closed' | 'opening' | 'open' and lives in App so it survives page turns. */
export default function Welcome({ cover, onOpen, onOpened, onNext }) {
  // 0 sealed, 1 flap up, 2 note sliding out, 3 note in front
  const [step, setStep] = useState(cover === 'open' ? 3 : 0)

  useEffect(() => {
    if (cover !== 'opening') return
    setStep(1)
    const timers = [
      setTimeout(() => setStep(2), 550),
      setTimeout(() => setStep(3), 1200),
      setTimeout(onOpened, 1850),
    ]
    return () => timers.forEach(clearTimeout)
  }, [cover, onOpened])

  const opened = cover === 'open'

  return (
    <div className="relative flex flex-1 flex-col items-center justify-center text-center">
      {/* cover ephemera */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="scrap lifted absolute top-[16%] left-0 hidden w-36 -rotate-6 p-3 lg:block">
          <Tape kind="stripe" rotate={-8} className="-top-3 left-6" />
          <PressedFlowers className="w-full" />
        </div>
        <Flower className="absolute -bottom-2 left-0 w-10 -rotate-12 sm:w-14 lg:bottom-28 lg:left-44" />
        <Flower petal="#f3d3bf" className="absolute bottom-6 left-9 w-7 max-[380px]:hidden sm:left-14 sm:w-9 lg:bottom-24 lg:left-60" />
        <Star className="absolute top-[10%] right-[14%] hidden w-9 rotate-12 text-gold lg:block" filled />
        <Star className="absolute -top-3 left-1 w-6 -rotate-12 text-gold lg:top-0 lg:left-[22%]" />
        <Sparkle className="absolute top-[44%] right-[8%] hidden w-9 text-rose md:block" />
      </div>
      <p className="lifted right-0 bottom-24 z-10 hidden size-32 rotate-12 place-content-center rounded-full bg-blush font-hand text-2xl leading-[0.95] font-bold text-rose-deep outline-2 -outline-offset-8 outline-rose-deep/50 outline-dashed md:absolute md:grid">
        {welcome.sticker.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </p>

      <div className="relative">
        <Tape kind="dots" rotate={-3} className="-top-4 left-1/2 h-7 w-32 -translate-x-1/2 sm:w-40" />
        <div className="cut-shadow">
          <div className="scrap px-7 pt-7 pb-6 sm:px-14" style={{ clipPath: torn(4, { sides: true }) }}>
            <h1
              id="welcome-title"
              tabIndex={-1}
              data-page-heading
              className="font-display text-[clamp(2.6rem,1.6rem+4.6vw,4.6rem)] leading-[0.98] font-medium"
            >
              <span className="mr-[0.6em] block sm:mr-[1.1em]">{welcome.title[0]}</span>
              <span className="ml-[0.4em] block text-rose-deep italic sm:ml-[0.8em]">{welcome.title[1]}</span>
            </h1>
            <p className="mt-3 text-base text-brown-deep sm:text-lg">{welcome.subtitle}</p>
          </div>
        </div>
      </div>

      <motion.p
        className="mt-4 max-w-80 font-hand text-2xl leading-tight font-bold sm:max-w-none sm:text-3xl"
        animate={{ opacity: step >= 1 ? 0 : 1 }}
        initial={false}
        aria-hidden={step >= 1}
      >
        {welcome.message}
      </motion.p>

      {/* Envelope. The space above it is where the flap and the note rise to. */}
      <div className="relative mt-14 w-[min(17.5rem,82vw)] sm:mt-16 sm:w-72">
        <Envelope open={step >= 1} label={welcome.envelopeLabel}>
          {step < 3 && (
            <motion.div
              className="scrap ruled lifted absolute inset-x-[7%] top-[6%] h-[88%]"
              initial={false}
              animate={{ y: step >= 2 ? '-72%' : '0%' }}
              transition={{ duration: 0.6, ease: [0.3, 0, 0.2, 1] }}
            />
          )}
        </Envelope>
        <AnimatePresence initial={false}>
          {step === 3 && (
            <motion.div
              key="note"
              className="scrap lifted absolute inset-x-[2%] -top-[42%] z-10 px-5 py-4 text-left font-hand text-[1.4rem] leading-7 font-medium"
              initial={{ y: -36, rotate: 0, scale: 0.96 }}
              animate={{ y: 0, rotate: -2.5, scale: 1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              <Tape kind="gingham" rotate={3} className="-top-3 right-6 w-16" />
              <strong className="block text-[1.7rem]">{welcome.note.greeting}</strong>
              {welcome.note.body}
            </motion.div>
          )}
        </AnimatePresence>
        {step === 3 &&
          ESCAPEES.map(({ Shape, x, y, c }, i) => (
            <motion.span
              key={i}
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 max-sm:hidden"
              initial={opened ? false : { x: 0, y: 0, opacity: 0, scale: 0.4 }}
              animate={{ x, y, opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: i * 0.06, ease: 'easeOut' }}
            >
              <Shape filled={Shape !== Sparkle || undefined} className={`drift ${c}`} style={{ '--t': `${6 + i}s` }} />
            </motion.span>
          ))}
      </div>

      <button
        type="button"
        className="btn z-10 mt-7"
        aria-disabled={cover === 'opening'}
        onClick={cover === 'closed' ? onOpen : opened ? onNext : undefined}
      >
        {cover === 'closed' && welcome.cta}
        {cover === 'opening' && welcome.ctaOpening}
        {opened && (
          <>
            {welcome.ctaOpened} <ArrowRight aria-hidden="true" className="size-5" />
          </>
        )}
      </button>

      <p className="mt-5 flex items-center gap-2 font-hand text-xl text-brown-deep lg:absolute lg:bottom-0 lg:left-0 lg:mt-0 lg:-rotate-3">
        {welcome.date}
      </p>
      <p className="font-hand text-xl font-bold text-rose-deep md:hidden">~ {welcome.sticker.join(' ')} ~</p>
    </div>
  )
}
