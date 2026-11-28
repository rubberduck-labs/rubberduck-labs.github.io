import { useId } from 'react';

// 17. mai er lampen en flaggstang, så da kommer lyset fra laptopen i stedet: et kjølig skjermlys fra lokket og opp
// mot ansiktet og brystet hans. Tegnet i samme 300 × 300-rute som bildet, bak strekene. Bare i mørk modus, som lampelyset.
export function LaptopGlow() {
  const id = useId();
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 300 300"
      className="pointer-events-none absolute inset-0 hidden h-full w-full opacity-0 animate-[fade-in_1.5s_ease-out_0.5s_forwards] motion-reduce:animate-none motion-reduce:opacity-100 dark:block"
    >
      <defs>
        <radialGradient id={`${id}g`} cx="122" cy="118" r="105" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#f0f9ff" stopOpacity="1" />
          <stop offset="0.5" stopColor="#bae6fd" stopOpacity="0.6" />
          <stop offset="1" stopColor="#bae6fd" stopOpacity="0" />
        </radialGradient>
        <filter id={`${id}b`}>
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>
      {/* Fra skjermkanten (lokket står fra ca. 117,103 til 129,141) og vifter ut mot ham */}
      <path d="M117 103 L129 141 L215 150 L205 25 Z" fill={`url(#${id}g)`} filter={`url(#${id}b)`} />
    </svg>
  );
}
