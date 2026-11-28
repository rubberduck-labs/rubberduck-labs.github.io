// 17. mai: lampehodet er borte, og lampefoten forlenges litt til en flaggstang med et norsk flagg som vaier i vinden.
// Ligger på toppen av lampefoten. Flagget henger under tankeboblen, så de ikke dekker hverandre.
// Flagget har riktige proporsjoner (22 × 16) og vaier svakt, men står stille for dem som har bedt om mindre bevegelse.
const RED = '#ba0c2f';
const BLUE = '#00205b';

export function NorwegianFlag() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2">
      {/* Flaggstangen, med en liten kule på toppen */}
      <div className="relative mx-auto h-[34px] w-[4px] bg-black">
        <div className="absolute -top-[5px] left-1/2 h-[8px] w-[8px] -translate-x-1/2 rounded-full bg-black" />
        {/* Flagget henger fra toppen av stangen og vaier ut mot høyre */}
        <svg viewBox="0 0 66 50" className="flag-wave absolute left-[3px] top-[2px] h-[50px] w-[66px] origin-left overflow-visible">
          <defs>
            <clipPath id="flag-cloth">
              <path d="M0 0 Q16 -4 33 0 T66 0 L66 48 Q50 44 33 48 T0 48 Z" />
            </clipPath>
          </defs>
          <g clipPath="url(#flag-cloth)">
            <rect x="0" y="-6" width="66" height="56" fill={RED} />
            <rect x="18" y="-6" width="12" height="56" fill="#fff" />
            <rect x="0" y="18" width="66" height="12" fill="#fff" />
            <rect x="21" y="-6" width="6" height="56" fill={BLUE} />
            <rect x="0" y="21" width="66" height="6" fill={BLUE} />
          </g>
          <path d="M0 0 Q16 -4 33 0 T66 0 L66 48 Q50 44 33 48 T0 48 Z" fill="none" stroke="#000" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}
