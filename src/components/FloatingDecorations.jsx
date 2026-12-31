import { memo } from 'react'
import { Heart, Sparkle, Star } from './Doodles.jsx'

// A few doodles on the desk around the book. CSS-only motion.
const BITS = [
  { Shape: Star, at: 'left-[2%] top-[16%] w-7 text-gold', t: 9 },
  { Shape: Heart, at: 'left-[4%] top-[58%] w-5 text-muted', t: 11 },
  { Shape: Sparkle, at: 'left-[1.5%] top-[80%] w-8 text-brown', t: 8 },
  { Shape: Sparkle, at: 'right-[2%] top-[30%] w-8 text-muted', t: 10 },
  { Shape: Star, at: 'right-[4%] top-[62%] w-6 text-gold', t: 12 },
  { Shape: Heart, at: 'right-[1.5%] top-[84%] w-5 text-muted', t: 9 },
]

function FloatingDecorations() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 hidden xl:block">
      {BITS.map(({ Shape, at, t }, i) => (
        <span key={i} className={`drift absolute ${at}`} style={{ '--t': `${t}s` }}>
          <Shape className="w-full" filled={i % 2 === 0 || undefined} />
        </span>
      ))}
    </div>
  )
}

export default memo(FloatingDecorations)
