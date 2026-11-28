import { useId } from 'react';

// Kaninører på utvikleren i påskemodus. Tegnet i samme 300 × 300-rute som bildet av ham og lagt oppå.
// Ørene er klippet langs toppen av håret (y ≈ 34), så de ser ut til å vokse rett opp av hodet. De heller litt fra hverandre.
const ABOVE_HAIR = 'M130 -40 H200 V40 L178 38.5 C172 34.5 166 33.5 160 34 C154 34.5 150 36 146 39 L130 42 Z';

export function BunnyEars() {
  const clipId = useId();
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 300 300"
      className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
    >
      <defs>
        <clipPath id={clipId}>
          <path d={ABOVE_HAIR} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`} stroke="#000" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
        {/* Bakre øre */}
        <g transform="rotate(14 169 37)">
          <path fill="#fff" d="M169 40 C162 30 162 12 164 2 C165 -3 173 -3 174 2 C176 12 176 30 169 40 Z" />
          <path fill="#f9a8d4" strokeWidth="1" d="M169 33 C166 25 166 13 167 7 C168 4 170 4 171 7 C172 13 172 25 169 33 Z" />
        </g>
        {/* Fremre øre */}
        <g transform="rotate(-8 157 37)">
          <path fill="#fff" d="M157 40 C150 30 150 12 152 3 C153 -2 161 -2 162 3 C164 12 164 30 157 40 Z" />
          <path fill="#f9a8d4" strokeWidth="1" d="M157 33 C154 25 154 14 155 8 C156 5 158 5 159 8 C160 14 160 25 157 33 Z" />
        </g>
      </g>
    </svg>
  );
}
