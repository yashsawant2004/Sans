import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { useReducedMotion } from 'motion/react'

const COLORS = ['#d9b365', '#eed9a6', '#dca6ae', '#b77b83', '#f5dfe2', '#96505b']
const LIFE = 7000

/** One shower of paper confetti on a canvas; stops and clears itself. */
export default function Confetti() {
  const ref = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const ratio = Math.min(window.devicePixelRatio || 1, 2)
    let w, h
    const resize = () => {
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * ratio
      canvas.height = h * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const bits = Array.from({ length: w < 640 ? 70 : 140 }, (_, i) => ({
      x: Math.random() * w,
      y: -20 - Math.random() * h * 0.9,
      size: 5 + Math.random() * 7,
      fall: 95 + Math.random() * 110,
      sway: 14 + Math.random() * 26,
      phase: Math.random() * 6.28,
      spin: (Math.random() - 0.5) * 6,
      round: i % 5 === 0,
      color: COLORS[i % COLORS.length],
    }))

    let frame
    let start
    const tick = (now) => {
      start ??= now
      const ms = now - start
      const t = ms / 1000
      ctx.clearRect(0, 0, w, h)
      if (ms > LIFE) return
      ctx.globalAlpha = Math.min(1, (LIFE - ms) / 1200)
      for (const b of bits) {
        const y = b.y + b.fall * t
        if (y < -20 || y > h + 20) continue
        ctx.save()
        ctx.translate(b.x + Math.sin(t * 1.6 + b.phase) * b.sway, y)
        ctx.rotate(b.phase + b.spin * t)
        ctx.scale(1, Math.cos(t * 4 + b.phase)) // paper tumbling
        ctx.fillStyle = b.color
        if (b.round) {
          ctx.beginPath()
          ctx.arc(0, 0, b.size / 2, 0, 6.29)
          ctx.fill()
        } else ctx.fillRect(-b.size / 2, -b.size / 3, b.size, b.size * 0.66)
        ctx.restore()
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
    }
  }, [reduced])

  if (reduced) return null
  return createPortal(<canvas ref={ref} data-confetti aria-hidden="true" className="pointer-events-none fixed inset-0 z-30 h-full w-full" />, document.body)
}
