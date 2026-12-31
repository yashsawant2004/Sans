import { motion } from 'motion/react'
import Confetti from '../components/Confetti.jsx'
import { Firework, Flower, Star } from '../components/Doodles.jsx'
import PageHeading from '../components/PageHeading.jsx'
import Tape from '../components/Tape.jsx'
import { finale } from '../data/messages.js'

const YEAR = 2027
const firstWeekday = new Date(YEAR, 0, 1).getDay()
const cells = [...Array(firstWeekday).fill(null), ...Array.from({ length: 31 }, (_, i) => i + 1)]
const weeks = Array.from({ length: Math.ceil(cells.length / 7) }, (_, w) => Array.from({ length: 7 }, (_, d) => cells[w * 7 + d] ?? null))
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

function Calendar() {
  return (
    <div className="scrap lifted relative w-full max-w-xs">
      <div aria-hidden="true" className="absolute -top-3 right-5 left-5 flex justify-between">
        {Array.from({ length: 11 }, (_, i) => (
          <span key={i} className="h-6 w-2 rounded-full border-2 border-brown bg-beige" />
        ))}
      </div>
      <div className="bg-rose-deep pt-5 pb-2 text-center font-display text-paper">
        <span className="block text-5xl leading-none font-bold">{YEAR}</span>
        <span className="font-hand text-2xl">January</span>
      </div>
      <table className="w-full table-fixed text-center text-sm">
        <caption className="sr-only">January {YEAR}, with the 1st circled</caption>
        <thead>
          <tr>
            {WEEKDAYS.map((d) => (
              <th key={d} scope="col" abbr={d} className="pt-2 pb-1 text-xs font-bold text-rose-deep">
                {d[0]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week, w) => (
            <tr key={w}>
              {week.map((day, d) => (
                <td key={d} className="relative h-8 border-t border-beige">
                  {day}
                  {day === 1 && (
                    <svg viewBox="0 0 50 40" fill="none" aria-hidden="true" className="absolute -inset-x-1 -inset-y-1.5 z-10 h-11 w-[calc(100%+0.5rem)]">
                      <motion.path
                        d="M36 7C20 0 4 9 5 21c1 13 22 18 34 10 11-8 7-24-9-27"
                        stroke="#96505b"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ delay: 1.2, duration: 0.7 }}
                      />
                    </svg>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="px-4 pt-1 pb-3 text-right font-hand text-xl font-bold text-rose-deep">{finale.calendarNote}</p>
    </div>
  )
}

export default function NewYearFinale({ onClose }) {
  return (
    <>
      <Confetti />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <Firework className="burst absolute top-3 right-2 w-20 text-gold sm:w-32 md:right-10" />
        <Firework rays={10} className="burst absolute top-2 right-[26%] hidden w-20 text-rose md:block" style={{ '--d': '.7s' }} />
        <Firework className="burst absolute bottom-10 left-14 hidden w-24 text-muted lg:block" style={{ '--d': '1.2s' }} />
        <Star filled className="drift absolute right-[7%] bottom-[30%] hidden w-7 text-gold lg:block" />
        <Star className="drift absolute top-[42%] left-[52%] hidden w-6 text-muted lg:block" style={{ '--t': '7s' }} />
      </div>

      <PageHeading id="finale-title" className="max-w-[78%] sm:max-w-3xl" underline={false}>
        {/* keep hyphenated words such as brand-new on one line */}
        {finale.title.split(' ').map((word, i) => (
          <span key={i}>
            <span className="whitespace-nowrap">{word}</span>{' '}
          </span>
        ))}
      </PageHeading>

      <motion.p
        className="relative mt-5 font-hand leading-[0.82] font-bold text-rose-deep"
        initial={{ opacity: 0, scale: 0.92, rotate: -4 }}
        animate={{ opacity: 1, scale: 1, rotate: -2 }}
        transition={{ delay: 0.5, duration: 0.5, ease: 'easeOut' }}
        style={{ originX: 0 }}
      >
        <span className="text-[clamp(3.1rem,1.4rem+8vw,7rem)]">
          {finale.greeting[0]} <span className="text-[1.25em] whitespace-nowrap">{finale.greeting[1]}</span>
        </span>
      </motion.p>

      <div className="relative mt-12 grid flex-1 items-center gap-12 lg:grid-cols-[20rem_1fr] lg:gap-16">
        <motion.div className="mx-auto w-full max-w-xs" initial={{ opacity: 0, rotate: -7 }} animate={{ opacity: 1, rotate: -2.5 }} transition={{ delay: 0.75, duration: 0.5 }}>
          <Calendar />
        </motion.div>

        <motion.div
          className="lifted relative max-w-xl bg-blush p-2.5"
          initial={{ opacity: 0, y: 24, rotate: 3 }}
          animate={{ opacity: 1, y: 0, rotate: 0.8 }}
          transition={{ delay: 0.95, duration: 0.5, ease: 'easeOut' }}
        >
          <Tape kind="gold" rotate={-5} className="-top-3 left-8 z-10" />
          <Flower className="absolute -right-3 -bottom-4 z-10 w-14 rotate-12" />
          <div className="scrap border border-dashed border-muted px-5 py-6 sm:px-8">
            <h2 className="font-hand text-4xl font-bold">{finale.dear}</h2>
            {finale.paragraphs.map((text) => (
              <p key={text} className="mt-3 text-base leading-relaxed sm:text-lg">
                {text}
              </p>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="relative mt-10 text-center">
        <button type="button" className="btn" onClick={onClose}>
          {finale.button}
        </button>
      </div>
    </>
  )
}
