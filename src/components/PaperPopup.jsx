import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'motion/react'
import { X } from 'lucide-react'
import Tape from './Tape.jsx'

/** Modal paper note. Escape, the backdrop and both buttons close it. */
export default function PaperPopup({ message, closeLabel, onClose }) {
  const panel = useRef(null)
  const closeButton = useRef(null)

  useEffect(() => {
    const returnTo = document.activeElement
    closeButton.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key !== 'Tab') return
      const items = [...panel.current.querySelectorAll('button')]
      const edge = e.shiftKey ? items[0] : items.at(-1)
      if (document.activeElement === edge || !panel.current.contains(document.activeElement)) {
        e.preventDefault()
        ;(e.shiftKey ? items.at(-1) : items[0]).focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      returnTo?.focus?.({ preventScroll: true })
    }
  }, [onClose])

  return createPortal(
    <motion.div
      className="fixed inset-0 z-[70] grid place-items-center overflow-y-auto bg-ink/45 p-5"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="popup-message"
        className="scrap ruled lifted relative w-full max-w-sm px-7 pt-12 pb-7 text-center"
        initial={{ y: 50, rotate: -7, scale: 0.92 }}
        animate={{ y: 0, rotate: -1.5, scale: 1 }}
        exit={{ y: 30, rotate: 4 }}
        transition={{ duration: 0.35, ease: [0.2, 0.8, 0.3, 1] }}
      >
        <Tape kind="dots" rotate={-3} className="-top-3 left-1/2 w-28 -translate-x-1/2" />
        <button type="button" aria-label="Close note" onClick={onClose} className="absolute top-1.5 right-1.5 grid size-11 place-items-center text-brown-deep hover:text-rose-deep">
          <X aria-hidden="true" className="size-5" />
        </button>
        <p id="popup-message" className="font-hand text-[2rem] leading-9 font-bold">
          {message}
        </p>
        <button ref={closeButton} type="button" className="btn mt-6" onClick={onClose}>
          {closeLabel}
        </button>
      </motion.div>
    </motion.div>,
    document.body,
  )
}
