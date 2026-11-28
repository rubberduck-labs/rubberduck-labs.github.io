import { useId } from 'react';

// Festhatt på utvikleren på forsiden når «party on» er skrudd på i terminalen. Tegnet i samme 300 × 300-rute som
// bildet av ham, på toppen av håret (y ≈ 31, midt ved x ≈ 161), og heller framover som hodet hans.
// Samme hatt som på teamsiden: rosa med gule prikker, hvit sikksakk og dusk.
export function ProgrammerPartyHat() {
  const clipId = useId();
  const cone = 'M-17 0 L0 -44 L17 0 Q0 6 -17 0 Z';
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 300 300"
      className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
    >
      <g transform="translate(161 41) rotate(-16) scale(0.85)" stroke="#000" strokeLinejoin="round" strokeLinecap="round">
        <defs>
          <clipPath id={clipId}>
            <path d={cone} />
          </clipPath>
        </defs>
        <path d={cone} fill="#f472b6" strokeWidth="2" />
        <g clipPath={`url(#${clipId})`} stroke="none">
          {[[-6, -7], [6, -11], [-2, -20], [4, -28], [-3, -34], [10, -3]].map(([cx, cy]) => (
            <circle key={`${cx},${cy}`} cx={cx} cy={cy} r="2.2" fill="#fde047" />
          ))}
          <polyline points="-20,-14 -15,-18 -10,-14 -5,-18 0,-14 5,-18 10,-14 15,-18 20,-14" fill="none" stroke="#fff" strokeWidth="1.8" />
        </g>
        <path d={cone} fill="none" strokeWidth="2" />
        <path d="M-18 0 Q0 6.5 18 0" fill="none" stroke="#fff" strokeWidth="3" />
        <path d="M-18 0 Q0 6.5 18 0" fill="none" strokeWidth="1" />
        <circle cx="0" cy="-45" r="4.5" fill="#fde047" strokeWidth="1.8" />
      </g>
    </svg>
  );
}
