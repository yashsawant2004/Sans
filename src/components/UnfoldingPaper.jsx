import { motion, useReducedMotion } from 'motion/react'

const STEP = 0.42
const FOLD = 0.55

/** Seconds until a paper with `count` folds lies flat. */
export const unfoldTime = (count) => (count - 1) * STEP + FOLD

/**
 * A sheet folded into sections. Each section starts folded up over the one
 * above and swings down. Pass `instant` to show it already open.
 */
export default function UnfoldingPaper({ folds, instant = false, sectionClass = '', className = '' }) {
  const flat = useReducedMotion() || instant
  return (
    <div className={`cut-shadow ${className}`}>
      {folds.map((content, i) => {
        const delay = (i - 1) * STEP
        const last = i === folds.length - 1
        return (
          <motion.div
            key={i}
            className={`relative ${sectionClass} ${last ? '' : 'border-b border-brown/20'}`}
            style={{ originY: 0, transformPerspective: 1400, zIndex: i }}
            initial={flat || i === 0 ? false : { rotateX: 172, opacity: 0 }}
            animate={{ rotateX: 0, opacity: 1 }}
            transition={{ duration: FOLD, delay, ease: [0.35, 0, 0.25, 1], opacity: { delay, duration: 0.01 } }}
          >
            {/* soft shading either side of the crease */}
            {i > 0 && (
              <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-7 bg-linear-to-b from-brown/12 to-transparent" />
            )}
            <motion.div
              initial={flat ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i === 0 ? 0 : delay + FOLD * 0.7, duration: 0.3 }}
            >
              {content}
            </motion.div>
          </motion.div>
        )
      })}
    </div>
  )
}
