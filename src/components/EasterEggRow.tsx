import { EasterEgg, type EggVariant } from './EasterEgg';

// Hauger av påskeegg oppå overkanten av bunnteksten i påskemodus, på alle sider. Hver haug er bygget nedenfra:
// rad for rad, smalere jo høyere opp, med litt tilfeldig plassering, størrelse og vinkel. Eggene øverst tegnes først,
// så de nederste ligger foran, som i en ekte haug. Tilfeldig, men den samme hver gang (fast frø).
// Raden har ingen høyde, så eggene legger seg oppå kanten uten å flytte noe.
const VARIANTS: EggVariant[] = ['pink', 'blue', 'yellow', 'mint', 'lilac'];

function random(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Midten av haugen i prosent av bredden, bredde nederst i px og antall rader. Den midterste skjules på smale skjermer, og de andre krymper der.
const HEAPS = [
  { at: 9, width: 190, rows: 5, className: '' },
  { at: 50, width: 120, rows: 3, className: 'max-sm:hidden' },
  { at: 88, width: 240, rows: 6, className: '' },
];

type Egg = { key: string; variant: EggVariant; x: number; bottom: number; width: number; rotate: number };

function heap(seed: number, width: number, rows: number): Egg[] {
  const rnd = random(seed);
  const eggs: Egg[] = [];
  for (let row = 0; row < rows; row++) {
    const half = (width / 2) * Math.pow(1 - row / rows, 0.9);
    const count = Math.max(1, Math.round((half * 2) / 24));
    for (let i = 0; i < count; i++) {
      const x = count === 1 ? 0 : -half + ((i + 0.5) / count) * half * 2 + (rnd() * 8 - 4);
      eggs.push({
        key: `${row}-${i}`,
        variant: VARIANTS[Math.floor(rnd() * VARIANTS.length)],
        x,
        bottom: -6 + row * 15 + Math.round(rnd() * 5 - 2),
        width: 28 + rnd() * 10 - row,
        rotate: Math.round(rnd() * 50 - 25),
      });
    }
  }
  // Øverste rad først, så de nederste ligger foran
  return eggs.reverse();
}

const PILES = HEAPS.map((h, n) => ({ ...h, eggs: heap(2024 + n, h.width, h.rows) }));

export function EasterEggRow() {
  return (
    <div aria-hidden="true" className="pointer-events-none relative z-10 h-0">
      {PILES.map((h) => (
        <div key={h.at} className={`absolute bottom-0 h-0 w-0 origin-bottom max-sm:scale-[0.55] ${h.className}`} style={{ left: `clamp(${h.width * 0.3}px, ${h.at}%, calc(100% - ${h.width * 0.3}px))` }}>
          {h.eggs.map((e) => (
            <EasterEgg
              key={e.key}
              variant={e.variant}
              className="absolute -translate-x-1/2"
              style={{ left: e.x, bottom: e.bottom, width: e.width, rotate: `${e.rotate}deg` }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
