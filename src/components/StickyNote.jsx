import { memo } from 'react'
import { motion } from 'motion/react'
import { Feather, MessagesSquare, Puzzle, RotateCw, Sprout, Sun, Zap } from 'lucide-react'
import { Heart, Paperclip, Pin } from './Doodles.jsx'
import Tape from './Tape.jsx'

const ICONS = { sun: Sun, chat: MessagesSquare, feather: Feather, zap: Zap, puzzle: Puzzle, sprout: Sprout }

const FASTENERS = {
  tape: <Tape kind="stripe" rotate={-4} className="-top-3 left-1/2 z-10 -translate-x-1/2 max-sm:w-20" />,
  gingham: <Tape kind="gingham" rotate={5} className="-top-3 left-1/2 z-10 -translate-x-1/2 max-sm:w-20" />,
  pin: <Pin className="absolute -top-3 left-1/2 z-10 w-7 -translate-x-1/2" />,
  clip: <Paperclip className="absolute -top-5 right-5 z-10 w-5" />,
}

/** A paper note that flips over to show the message on its back. */
function StickyNote({ note, open, onToggle, look, hint }) {
  const Icon = ICONS[note.icon] ?? Sun
  return (
    <motion.li
      className={`relative ${look.place}`}
      initial={{ opacity: 0, y: 18, rotate: look.tilt * 2.5 }}
      animate={{ opacity: 1, y: 0, rotate: look.tilt }}
      whileHover={{ y: -5, rotate: look.tilt * 0.3 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      {FASTENERS[look.fastener]}
      <button
        type="button"
        aria-expanded={open}
        onClick={() => onToggle(note.id)}
        className="@container block aspect-square w-full"
        style={{ perspective: 900 }}
      >
        <motion.span
          className="relative block h-full w-full"
          style={{ transformStyle: 'preserve-3d' }}
          initial={false}
          animate={{ rotateY: open ? 180 : 0 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        >
          <span
            aria-hidden={open}
            className={`face lifted flex flex-col items-center justify-center gap-1 rounded-br-[28px] p-2 pt-5 sm:gap-2 ${look.color}`}
          >
            <Icon aria-hidden="true" strokeWidth={1.5} className="size-[clamp(1.4rem,20cqi,2.6rem)] shrink-0 text-rose-deep" />
            <span className="font-hand text-[clamp(1.2rem,15cqi,2.05rem)] leading-[1.05] font-bold">{note.front}</span>
            <span className="inline-flex items-center gap-1 text-xs text-brown-deep">
              <RotateCw aria-hidden="true" className="size-3" /> {hint}
            </span>
          </span>
          <span
            aria-hidden={!open}
            className="face scrap ruled lifted flex flex-col items-center justify-center gap-1 rounded-bl-[28px] p-2 pt-4"
            style={{ transform: 'rotateY(180deg)', '--line': '1.75rem' }}
          >
            <span className="font-hand text-[clamp(1.12rem,14.5cqi,1.95rem)] leading-[1.12] font-medium text-balance">
              {note.back}
            </span>
            <Heart filled className="w-4 shrink-0 text-rose @max-[150px]:hidden" />
          </span>
        </motion.span>
      </button>
    </motion.li>
  )
}

export default memo(StickyNote)
