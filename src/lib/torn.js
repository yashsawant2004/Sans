// Builds a clip-path polygon with an irregular "torn paper" edge.
// Deterministic (seeded) so a scrap keeps the same shape between renders.
export function torn(seed = 1, { top = false, bottom = true, sides = false, depth = 7, steps = 26 } = {}) {
  let s = seed * 9301 + 49297
  const rnd = () => {
    s = (s * 9301 + 49297) % 233280
    return s / 233280
  }
  const px = () => (rnd() * depth).toFixed(1)
  const pts = []
  for (let i = 0; i <= steps; i++) pts.push(`${((i / steps) * 100).toFixed(1)}% ${top ? px() : 0}px`)
  if (sides) for (let i = 1; i < 8; i++) pts.push(`calc(100% - ${px()}px) ${(i / 8) * 100}%`)
  for (let i = steps; i >= 0; i--)
    pts.push(`${((i / steps) * 100).toFixed(1)}% calc(100% - ${bottom ? px() : 0}px)`)
  if (sides) for (let i = 7; i > 0; i--) pts.push(`${px()}px ${(i / 8) * 100}%`)
  return `polygon(${pts.join(',')})`
}
