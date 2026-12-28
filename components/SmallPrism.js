const rows = [[70, 'h1', 26], [180, 'h2', 64], [290, 'h3', 130]]

export default function SmallPrism() {
  return (
    <svg viewBox="0 0 380 360" role="img" aria-label="A white beam entering a prism and leaving as three coloured waves.">
      <path className="beam" d="M0 208L58 186" />
      {rows.map(([y, c, len]) => {
        let d = `M96 ${180 + (y - 180) * 0.1}L180 ${y}`
        for (let x = 0; x <= 200; x += 4) d += `L${180 + x} ${(y - 22 * Math.sin((2 * Math.PI * x) / len)).toFixed(1)}`
        return <path key={c} className={`wave ${c}`} d={d} />
      })}
      <path className="prism" d="M76 110L142 232L10 232Z" />
    </svg>
  )
}
