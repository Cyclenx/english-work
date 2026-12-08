export default function TrendChart({ title, days, values, isAlert }) {
  const width = 480
  const height = 136
  const padX = 28
  const padY = 18
  const stepX = (width - padX * 2) / (values.length - 1)

  const points = values.map((v, i) => {
    const x = padX + i * stepX
    const y =
      height -
      padY -
      (Math.max(0, Math.min(100, v)) / 100) * (height - padY * 2)
    return { x, y, v }
  })

  const polyline = points.map((pt) => `${pt.x},${pt.y}`).join(' ')
  const strokeColor = isAlert ? '#F59E0B' : '#10B981'

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs text-ink-muted">
        <span>{title}</span>
        <span className="tabular-mono">0–100%</span>
      </div>
      <div className="bg-obsidian border border-white/10 p-3 rounded-sm">
        <svg
          viewBox={`0 0 ${width} ${height + 22}`}
          className="w-full h-auto"
          role="img"
          aria-label={title}
        >
          {[25, 50, 75].map((ref) => {
            const y = height - padY - (ref / 100) * (height - padY * 2)
            return (
              <g key={ref}>
                <line
                  x1={padX}
                  y1={y}
                  x2={width - padX}
                  y2={y}
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="1"
                />
                <text
                  x={4}
                  y={y + 3}
                  fill="#6B7280"
                  fontSize="9"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {ref}
                </text>
              </g>
            )
          })}

          <polyline
            fill="none"
            stroke={strokeColor}
            strokeWidth="2"
            points={polyline}
          />

          {points.map((pt, idx) => (
            <g key={days[idx]}>
              <circle cx={pt.x} cy={pt.y} r="3" fill={strokeColor} />
              <text
                x={pt.x}
                y={height + 14}
                textAnchor="middle"
                fill="#9CA3AF"
                fontSize="10"
                fontFamily="IBM Plex Mono, monospace"
              >
                {days[idx]}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  )
}
