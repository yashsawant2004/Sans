// Original hand-drawn style illustrations. All decorative, so aria-hidden.

// `filled` only means something to Star and Heart; dropped here for the rest
function Svg({ box = '0 0 40 40', className = '', filled: _filled, children, ...rest }) {
  return (
    <svg
      viewBox={box}
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  )
}

export const Star = ({ filled, ...p }) => (
  <Svg {...p}>
    <path
      d="M20.5 4.5c1.5 3.6 2.8 7 4 10.4 3.8.1 7.3.3 11.2.9-3 2.7-5.8 4.9-8.6 7.5 1.2 3.9 2.2 7.5 3.1 11.7-3.6-2.2-6.7-4.4-10-6.5-3.4 2.3-6.4 4.5-10 6.7 1-4.2 2-7.9 3-11.9-3-2.5-5.9-4.8-8.7-7.7 4-.4 7.6-.6 11.4-.7 1.4-3.6 2.9-6.9 4.6-10.4Z"
      fill={filled ? 'currentColor' : 'none'}
    />
  </Svg>
)

export const Heart = ({ filled, ...p }) => (
  <Svg {...p}>
    <path
      d="M20 33C9.5 25.5 5 18.8 6.7 12.7c1.9-6 10-6.4 13.5 1.2 3-8 12.4-7.7 13.7-1.7C35.2 19 30 25.7 20 33Z"
      fill={filled ? 'currentColor' : 'none'}
    />
  </Svg>
)

export const Sparkle = (p) => (
  <Svg {...p}>
    <path d="M20 5c1 9 5 13.5 14.5 15C25 21.5 21 26 20 35c-1-9-5-13.5-14.5-15C15 18.5 19 14 20 5Z" />
  </Svg>
)

export const Arrow = (p) => (
  <Svg box="0 0 60 40" {...p}>
    <path d="M4 8c16-5 36 2 46 22M50 30c-1-5-1-8 0-13M50 30c-5-2-8-3-13-3" />
  </Svg>
)

export const Underline = (p) => (
  <Svg box="0 0 200 14" preserveAspectRatio="none" {...p}>
    <path d="M3 9c40-6 82-6 120-3 25 2 50 1 74-2M30 12c40-3 90-3 130-1" vectorEffect="non-scaling-stroke" />
  </Svg>
)

export function Paperclip({ className = '' }) {
  return (
    <Svg box="0 0 24 60" className={className} strokeWidth="2.4">
      <path d="M18 16v28c0 9-13 9-13 0V13c0-12 17-12 17 0" stroke="#a88b7d" />
      <path d="M18 16v26c0 4-7 4-7 0V18" stroke="#c3a899" />
    </Svg>
  )
}

export function Pin({ className = '' }) {
  return (
    <Svg box="0 0 30 34" className={className} stroke="none">
      <ellipse cx="19" cy="29" rx="8" ry="3" fill="#51433e" opacity=".18" />
      <path d="M15 18v11" stroke="#927568" strokeWidth="1.8" />
      <circle cx="15" cy="12" r="9" fill="#b77b83" />
      <path d="M10 9c1-2.5 3-3.5 5-3.5" stroke="#f5dfe2" strokeWidth="2" />
    </Svg>
  )
}

function Bloom({ x, y, r = 9, petal = '#e6b8bf', core = '#d9b365', turn = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <path
          key={a}
          transform={`rotate(${a})`}
          d={`M0 0C${-r * 0.8} ${-r * 0.5} ${-r * 0.7} ${-r * 1.5} 0 ${-r * 1.45}C${r * 0.75} ${-r * 1.55} ${r * 0.8} ${-r * 0.45} 0 0Z`}
          fill={petal}
          stroke="#96505b"
          strokeWidth="1"
        />
      ))}
      <circle r={r * 0.33} fill={core} stroke="#927568" strokeWidth="1" />
    </g>
  )
}

export const Flower = ({ petal, ...p }) => (
  <Svg {...p}>
    <Bloom x={20} y={21} r={11} petal={petal} turn={8} />
  </Svg>
)

const leaf = { fill: '#c9cba9', stroke: '#83875f', strokeWidth: 1 }

export const PressedFlowers = (p) => (
  <Svg box="0 0 120 200" {...p}>
    <path d="M58 196C60 150 52 110 62 46M58 140C42 124 34 108 30 84M59 156c14-14 24-26 30-48" stroke="#83875f" strokeWidth="1.8" />
    <path d="M57 170c-14-2-22-8-26-20 14 0 23 7 26 20Z" {...leaf} />
    <path d="M59 124c10-4 16-11 17-22-11 2-17 10-17 22Z" {...leaf} />
    <path d="M44 122c-10 1-17-2-23-10 10-3 18 1 23 10Z" {...leaf} />
    <path d="M59 184c12 0 20-5 26-15-13-2-22 4-26 15Z" {...leaf} />
    <Bloom x={62} y={40} r={19} turn={12} />
    <Bloom x={29} y={78} r={13} petal="#f3d3bf" turn={-20} />
    <Bloom x={90} y={102} r={12} petal="#f5dfe2" turn={30} />
  </Svg>
)

export const Firework = ({ rays = 12, ...p }) => (
  <Svg box="0 0 100 100" strokeWidth="2.4" {...p}>
    {Array.from({ length: rays }, (_, i) => {
      const a = (i / rays) * Math.PI * 2
      const far = i % 2 ? 34 : 46
      const at = (r) => `${(50 + Math.cos(a) * r).toFixed(1)} ${(50 + Math.sin(a) * r).toFixed(1)}`
      return <path key={i} pathLength="1" d={`M${at(13)}L${at(far)}`} />
    })}
  </Svg>
)
