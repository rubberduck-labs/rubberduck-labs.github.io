// Kaninører på utvikleren i påskemodus, på en smal hårbøyle. Tegnet i samme 300 × 300-rute som bildet av ham
// og lagt oppå. Håret starter ved y ≈ 31; han lener seg fram, så ørene heller litt bakover.
export function BunnyEars() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 300 300"
      className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
    >
      <g stroke="#000" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
        {/* Bakre øre, mer på skrå */}
        <g transform="rotate(16 171 34)">
          <path fill="#fff" d="M171 35 C165 26 164 12 166 3 C167 -2 175 -2 176 3 C178 12 177 26 171 35 Z" />
          <path fill="#f9a8d4" strokeWidth="1.1" d="M171 30 C168 23 168 13 169 7 C170 4 172 4 173 7 C174 13 174 23 171 30 Z" />
        </g>
        {/* Fremre øre */}
        <g transform="rotate(-6 156 36)">
          <path fill="#fff" d="M156 37 C150 28 149 13 151 4 C152 -1 160 -1 161 4 C163 13 162 28 156 37 Z" />
          <path fill="#f9a8d4" strokeWidth="1.1" d="M156 32 C153 25 153 15 154 8 C155 5 157 5 158 8 C159 15 159 25 156 32 Z" />
        </g>
        {/* Hårbøylen over hodet */}
        <path fill="none" strokeWidth="3.2" d="M145 44 C149 35 160 30 172 31 C177 32 180 35 182 40" />
      </g>
    </svg>
  );
}
