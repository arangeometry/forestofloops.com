// An A for Arannya, shaped like a conifer, holding two stacked loops. Geometry: both loops are
// tangent to the legs' centre lines, and the loops meet at one point.
export const LEGS = 'M4 29L16 3L28 29'
export const LOOPS = [[21.6, 7.795], [10.614, 3.191]]

export default function Mark() {
  return (
    <svg className="mark" viewBox="2 1 28 30" aria-hidden="true">
      <path d={LEGS} />
      {LOOPS.map(([cy, r]) => <circle key={cy} cx="16" cy={cy} r={r} />)}
    </svg>
  )
}
