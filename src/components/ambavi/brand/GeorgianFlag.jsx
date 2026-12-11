function BolnisiCross({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-3.5" y="-17" width="7" height="34" fill="#D9242B" />
      <rect x="-17" y="-3.5" width="34" height="7" fill="#D9242B" />
      {[
        [-11, -11],
        [11, -11],
        [-11, 11],
        [11, 11],
      ].map(([dx, dy], i) => (
        <g key={i} transform={`translate(${dx} ${dy})`}>
          <rect x="-1" y="-4.5" width="2" height="9" fill="#D9242B" />
          <rect x="-4.5" y="-1" width="9" height="2" fill="#D9242B" />
        </g>
      ))}
    </g>
  );
}

/** The five-cross flag of Georgia, drawn as clean SVG. */
export default function GeorgianFlag({ className = "", waving = true, rounded = true }) {
  return (
    <svg
      viewBox="0 0 300 200"
      className={`${waving ? "flag-wave" : ""} ${className}`}
      role="img"
      aria-label="Flag of Georgia"
      style={rounded ? { borderRadius: "0.5rem", overflow: "hidden" } : undefined}
    >
      <rect width="300" height="200" fill="#FFFFFF" />
      <rect x="130" y="0" width="40" height="200" fill="#D9242B" />
      <rect x="0" y="80" width="300" height="40" fill="#D9242B" />
      <BolnisiCross x={65} y={40} s={1} />
      <BolnisiCross x={235} y={40} s={1} />
      <BolnisiCross x={65} y={160} s={1} />
      <BolnisiCross x={235} y={160} s={1} />
      <rect width="300" height="200" fill="none" stroke="rgba(24,33,47,0.12)" strokeWidth="2" />
    </svg>
  );
}