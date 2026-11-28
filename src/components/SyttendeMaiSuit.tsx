// Utvikleren pynter seg til 17. mai: blå blazer, hvit skjorte, rødt slips og en 17. mai-sløyfe på jakkeslaget.
// Blazeren ligger bak tegningen og er klippet til skjorta og ermene med samme maske som julegenseren
// (public/sweater-mask.png), så strekene og foldene ligger oppå. Skjortebrystet er en hvit V under kragen.
// Slipset og sløyfen ligger oppå tegningen. Alt i samme 300 × 300-rute som bildet.
const NAVY = '#1e3a8a';
const RED = '#c8102e';
const BLUE = '#00205b';
const V = 'M150 86 L174 84 L165 124 Z';

export function SuitJacket() {
  const mask = `url(${import.meta.env.BASE_URL}sweater-mask.png)`;
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{ maskImage: mask, WebkitMaskImage: mask, maskSize: '100% 100%', WebkitMaskSize: '100% 100%' }}
    >
      <svg viewBox="0 0 300 300" className="h-full w-full">
        <path fillRule="evenodd" fill={NAVY} d={`M100 60 H240 V170 H100 Z ${V}`} />
        <path d={V} fill="#fff" />
      </svg>
    </div>
  );
}

export function SuitTie() {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 300 300" className="pointer-events-none absolute inset-0 h-full w-full">
      {/* Slipset: knute og blad, med hvite striper */}
      <g stroke="#000" strokeWidth="1.2" strokeLinejoin="round">
        <path d="M157.5 92 L164.5 91.5 L163.5 97 L159 97.3 Z" fill={RED} />
        <path d="M159 97.3 L163.5 97 L166.5 116 L163.5 121 L159.5 116.5 Z" fill={RED} />
        <path d="M159.8 101 L164 100.6 M160.2 106 L164.8 105.6 M160.6 111 L165.4 110.6" stroke="#fff" fill="none" />
      </g>
      {/* 17. mai-sløyfe på jakkeslaget: rød, hvit og blå roset med to bånd */}
      <g stroke="#000" strokeWidth="0.8">
        <path d="M184 103 l-3 8 l3 -2 l2 3 z" fill={RED} />
        <path d="M186 103 l1 8 l1.6 -2.5 l2.6 1.8 z" fill={BLUE} />
        <circle cx="185" cy="101" r="4.2" fill={RED} />
        <circle cx="185" cy="101" r="2.8" fill="#fff" stroke="none" />
        <circle cx="185" cy="101" r="1.5" fill={BLUE} stroke="none" />
      </g>
    </svg>
  );
}
