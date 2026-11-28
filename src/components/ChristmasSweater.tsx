// Stygg julegenser på utvikleren i julemodus. Mønsteret ligger bak tegningen og er klippet til skjorta med en maske
// (public/sweater-mask.png), så alle de svarte strekene, foldene og kragen ligger oppå som før. Innsiden av tegningen
// er gjennomsiktig, så mønsteret synes der skjorta er. Masken er laget fra tegningens egne piksler: skjorta og ermene,
// men ikke hendene eller kragen. Mønsteret er tegnet i samme 300 × 300-rute som bildet.
const RED = '#c62828';
const GREEN = '#15803d';
const WHITE = '#fff';

export function ChristmasSweater() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{
        maskImage: `url(${import.meta.env.BASE_URL}sweater-mask.png)`,
        WebkitMaskImage: `url(${import.meta.env.BASE_URL}sweater-mask.png)`,
        maskSize: '100% 100%',
        WebkitMaskSize: '100% 100%',
      }}
    >
      <svg viewBox="0 0 300 300" className="h-full w-full">
        <defs>
          {/* Hvit sikksakk, som strikkede border */}
          <pattern id="sweater-zigzag" width="6" height="6" patternUnits="userSpaceOnUse">
            <polyline points="0,5 3,1 6,5" fill="none" stroke={WHITE} strokeWidth="1.4" />
          </pattern>
          {/* Snøkrystaller på grønt */}
          <pattern id="sweater-flakes" width="11" height="12" patternUnits="userSpaceOnUse">
            <rect width="11" height="12" fill={GREEN} />
            <g stroke={WHITE} strokeWidth="0.9" strokeLinecap="round" transform="translate(5.5 6)">
              <line x1="-3" y1="0" x2="3" y2="0" />
              <line x1="-1.5" y1="-2.6" x2="1.5" y2="2.6" />
              <line x1="-1.5" y1="2.6" x2="1.5" y2="-2.6" />
            </g>
          </pattern>
          {/* Små juletrær og hvite prikker på rødt */}
          <pattern id="sweater-trees" width="12" height="11" patternUnits="userSpaceOnUse">
            <rect width="12" height="11" fill={RED} />
            <polygon points="3,1.5 5.5,7 0.5,7" fill={GREEN} />
            <rect x="2.4" y="7" width="1.2" height="1.5" fill={WHITE} />
            <circle cx="9" cy="3" r="0.7" fill={WHITE} />
            <circle cx="9.5" cy="8.5" r="0.7" fill={WHITE} />
          </pattern>
        </defs>

        {/* Rød bunn over hele skjorta */}
        <rect x="120" y="70" width="100" height="90" fill={RED} />
        {/* Øverste border: sikksakk */}
        <rect x="120" y="93" width="100" height="6" fill="url(#sweater-zigzag)" />
        {/* Grønt belte med snøkrystaller, med hvite kantlinjer */}
        <rect x="120" y="100" width="100" height="12" fill="url(#sweater-flakes)" />
        <line x1="120" y1="100" x2="220" y2="100" stroke={WHITE} strokeWidth="1" />
        <line x1="120" y1="112" x2="220" y2="112" stroke={WHITE} strokeWidth="1" />
        {/* Nederste border: sikksakk */}
        <rect x="120" y="113" width="100" height="6" fill="url(#sweater-zigzag)" />
        {/* Juletrær og prikker nedover */}
        <rect x="120" y="120" width="100" height="40" fill="url(#sweater-trees)" />
      </svg>
    </div>
  );
}
