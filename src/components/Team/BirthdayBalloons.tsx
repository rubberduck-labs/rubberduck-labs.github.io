// Ballonger på bursdagen, bundet fast i overkanten av navneboksen på kortet og svevende opp ved siden av hodet.
// Laget følger boksens overkant (120 px, 160 px på store skjermer), også når boksen vokser ved hover,
// og da svever ballongene opp og ut over kortet. Svever svakt, men står stille for dem som har bedt om mindre bevegelse.
const BALLOONS = [
  { x: 30, y: 40, color: '#ef4444', delay: '0s' },
  { x: 78, y: 24, color: '#3b82f6', delay: '-1.2s' },
  { x: 56, y: 82, color: '#22c55e', delay: '-0.6s' },
];
// Knuten der snorene er bundet fast, nederst i midten, litt inn i boksens overkant
const KNOT = { x: 54, y: 224 };

export function BirthdayBalloons() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 110 216"
      className="pointer-events-none absolute left-[2%] z-[12] h-[124px] w-[63px] lg:left-[6%] overflow-visible transition-all duration-300 bottom-[120px] lg:bottom-[160px] lg:h-[216px] lg:w-[110px] hover-supported:group-hover:bottom-full"
    >
      {/* Snorene står stille og går litt inn i boksen, så de ser fastbundet ut. Ballongene ligger oppå toppen av snorene
          og dekker dem når de svever opp og ned. */}
      {BALLOONS.map((b) => (
        <path
          key={`snor-${b.color}`}
          d={`M${b.x} ${b.y + 18} C${b.x + 6} ${b.y + 90} ${KNOT.x - 8} ${KNOT.y - 60} ${KNOT.x} ${KNOT.y}`}
          fill="none"
          stroke="#000"
          strokeWidth="1.4"
        />
      ))}
      {BALLOONS.map((b) => (
        <g key={b.color} className="balloon-float" style={{ animationDelay: b.delay }}>
          <ellipse cx={b.x} cy={b.y} rx="23" ry="28" fill={b.color} stroke="#000" strokeWidth="2.2" />
          <ellipse cx={b.x - 8} cy={b.y - 10} rx="5" ry="8" fill="#fff" opacity="0.55" />
          <path d={`M${b.x - 4} ${b.y + 32} L${b.x} ${b.y + 27} L${b.x + 4} ${b.y + 32} Z`} fill={b.color} stroke="#000" strokeWidth="1.4" strokeLinejoin="round" />
        </g>
      ))}
    </svg>
  );
}
