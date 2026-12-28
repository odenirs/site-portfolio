import { useEffect, useRef } from 'react'
import { Database } from 'lucide-react'
import './DataLandscape.css'

const width = 800
const height = 560

// Project a layer of the surface onto a fixed canvas. The labels use the
// same coordinates so their leaders meet the ridges at every screen size.
function ridge(x, depth) {
  const hill = (cx, cy, sx, sy) => Math.exp(-(((x - cx) / sx) ** 2 + ((depth - cy) / sy) ** 2))
  return 264 + depth * 261
    - 229 * hill(494 - depth * 102, 0.33, 114, 0.255)
    - 125 * hill(154 + depth * 174, 0.39, 101, 0.255)
    - 151 * hill(553 + depth * 81, 0.63, 130, 0.232)
    - 64 * hill(310, 0.84, 136, 0.18)
    + 16 * Math.sin(x / 48 + 6 * depth) + 10 * Math.cos(x / 85 - 9 * depth)
}

function drawLandscape(canvas) {
  const ctx = canvas.getContext('2d')
  const scale = Math.min(2, window.devicePixelRatio || 1)
  canvas.width = width * scale
  canvas.height = height * scale
  ctx.scale(scale, scale)

  // Fixed seed keeps the dust pattern stable on reload.
  let seed = 19
  function random() {
    seed = seed * 16807 % 2147483647
    return seed / 2147483647
  }
  for (let i = 0; i < 940; i++) {
    const x = random() * width
    const y = random() * height
    const size = 0.4 + random() ** 4 * 1.5
    ctx.fillStyle = 'rgba(200,255,154,' + random() * 0.62 + ')'
    ctx.fillRect(x, y, size, size)
  }

  // Draw from back to front. A translucent fill gives the mesh depth
  // without an animation loop or a WebGL dependency.
  const palette = ctx.createLinearGradient(0, 98, 0, 505)
  palette.addColorStop(0, '#efff99')
  palette.addColorStop(0.28, '#bbfb64')
  palette.addColorStop(0.53, '#77f78f')
  palette.addColorStop(0.78, '#29bd92')
  palette.addColorStop(1, '#146655')
  const cols = 138
  const rows = 82
  let prev
  for (let row = 0; row <= rows; row++) {
    const depth = row / rows
    const points = []
    const path = new Path2D()
    for (let col = 0; col <= cols; col++) {
      const x = (col / cols - 0.5) * (width + depth * 305) + 400 - 106 * depth
      const y = ridge(x, depth)
      points.push([x, y])
      path.lineTo(x, y)
    }

    const fill = new Path2D(path)
    fill.lineTo(width, height)
    fill.lineTo(0, height)
    ctx.fillStyle = 'rgba(6,16,16,.14)'
    ctx.fill(fill)
    ctx.strokeStyle = palette
    ctx.lineWidth = 0.72
    ctx.globalAlpha = 0.55
    ctx.stroke(path)
    ctx.beginPath()
    if (prev) {
      points.forEach(([x, y], col) => {
        ctx.moveTo(...prev[col])
        ctx.lineTo(x, y)
      })
      ctx.globalAlpha = 0.32
      ctx.stroke()
    }
    ctx.globalAlpha = 1
    ctx.fillStyle = palette
    ctx.beginPath()
    points.forEach(([x, y]) => {
      const radius = 0.78 + random() ** 4 * 0.85 + depth * 0.27
      ctx.moveTo(x + radius, y)
      ctx.arc(x, y, radius, 0, 2 * Math.PI)
    })
    ctx.fill()
    prev = points
  }
}

function PythonMark() {
  return (
    <svg viewBox="0 0 32 32" width="21" height="21">
      <path id="python-top" fill="#61b3ed" fillRule="evenodd" d="M16 1C9 1 8.5 2.8 8.5 5.1v3.2H16v1H5c-3.3 0-4.5 2.5-4.5 7.1 0 4.1 1.5 6.6 4.5 6.6h2.4v-3.3c0-2.7 2.2-4.5 4.7-4.5h7.5c2.2 0 3.9-1.8 3.9-4V5.1C23.5 2.4 21.2 1 16 1Zm-4.2 2.5a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 1 0 0-2.8Z" />
      <path fill="#ffda56" fillRule="evenodd" transform="rotate(180 16 16)" d="M16 1C9 1 8.5 2.8 8.5 5.1v3.2H16v1H5c-3.3 0-4.5 2.5-4.5 7.1 0 4.1 1.5 6.6 4.5 6.6h2.4v-3.3c0-2.7 2.2-4.5 4.7-4.5h7.5c2.2 0 3.9-1.8 3.9-4V5.1C23.5 2.4 21.2 1 16 1Zm-4.2 2.5a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 1 0 0-2.8Z" />
    </svg>
  )
}

function PowerBIMark() {
  return (
    <svg viewBox="0 0 24 24" width="21" height="21">
      <rect x="14" y="1" width="8" height="22" rx="1.5" fill="#ffe177" />
      <rect x="8" y="7" width="8" height="16" rx="1.5" fill="#ffcd32" />
      <rect x="2" y="13" width="8" height="10" rx="1.5" fill="#e7a316" />
    </svg>
  )
}

const labels = [
  { name: 'Python', x: 201, depth: 0.355, icon: <PythonMark /> },
  { name: 'SQL', x: 464, depth: 0.29, icon: <Database size={20} color="#74d9ff" /> },
  { name: 'Power BI', x: 601, depth: 0.73, icon: <PowerBIMark /> },
]

export default function DataLandscape() {
  const ref = useRef(null)
  useEffect(() => {
    drawLandscape(ref.current)
  }, [])

  return (
    <div className="landscape" aria-hidden="true">
      <canvas ref={ref} />
      {labels.map(({ name, x, depth, icon }) => (
        <div className="marker" key={name} style={{ left: x / width * 100 + '%', top: ridge(x, depth) / height * 100 + '%' }}>
          <span>{icon}{name}</span>
        </div>
      ))}
    </div>
  )
}
