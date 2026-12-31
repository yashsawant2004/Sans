import { motion } from 'motion/react'
import { Heart } from './Doodles.jsx'

/**
 * Paper envelope with a hinged flap. Children sit inside it, behind the front
 * pocket, so anything animated upwards slides out naturally.
 */
export default function Envelope({ open, label, className = '', children }) {
  return (
    <div className={`relative aspect-[3/2] ${className}`} style={{ perspective: 1000 }}>
      <div className="lifted absolute inset-0 rounded-md bg-[#d9b9a6]" />
      <div className="absolute inset-0 z-[2]">{children}</div>

      <svg viewBox="0 0 300 200" className="absolute inset-0 z-[3] h-full w-full" aria-hidden="true">
        <path d="M0 4 148 112 0 196Z" fill="#f2dccf" />
        <path d="M300 4 152 112 300 196Z" fill="#f2dccf" />
        <path d="M4 200 138 98q12-9 24 0l134 102Z" fill="#f8e8de" stroke="#dcbfae" />
        <path d="M14 193 142 103q8-6 16 0l128 90" fill="none" stroke="#dca6ae" strokeDasharray="4 5" />
      </svg>

      <motion.div
        className="absolute inset-x-0 top-0 h-[62%]"
        style={{ originY: 0, transformStyle: 'preserve-3d' }}
        initial={false}
        animate={{ rotateX: open ? 180 : 0, zIndex: open ? 1 : 4 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1], zIndex: { delay: open ? 0.3 : 0, duration: 0 } }}
      >
        <div className="face">
          <svg viewBox="0 0 300 124" className="h-full w-full drop-shadow-sm" aria-hidden="true">
            <path d="M3 0h294q3 2 0 5L163 118q-13 10-26 0L3 5Q0 2 3 0Z" fill="#f5e0d3" stroke="#dcbfae" />
          </svg>
          {label && (
            <span className="absolute inset-x-0 top-[12%] text-center font-hand text-3xl font-bold">{label}</span>
          )}
          <span className="absolute bottom-[-9%] left-1/2 grid size-12 -translate-x-1/2 place-items-center rounded-[47%_53%_50%_50%/52%_48%_54%_46%] bg-rose-deep text-blush shadow-md">
            <Heart filled className="w-5" />
          </span>
        </div>
        <div className="face" style={{ transform: 'rotateX(180deg)' }}>
          <svg viewBox="0 0 300 124" className="h-full w-full -scale-y-100" aria-hidden="true">
            <path d="M3 0h294q3 2 0 5L163 118q-13 10-26 0L3 5Q0 2 3 0Z" fill="#e8c6bd" />
            <path d="M24 6h252L160 104q-10 8-20 0Z" fill="none" stroke="#fffdf8" strokeDasharray="3 6" />
          </svg>
        </div>
      </motion.div>
    </div>
  )
}
