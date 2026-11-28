import { useEffect, useId, useState } from 'react';

// Festhatt på bursdagen (ballongene er i BirthdayBalloons). Portrettene er utklipte tegninger med gjennomsiktig bakgrunn, og hodet sitter
// litt forskjellig i hver av dem. Derfor finner vi toppen av hodet fra bildets egne piksler: den øverste raden som
// ikke er gjennomsiktig, og midten av den. Tegningen ligger i en SVG med samme koordinater, polstring og
// «object-contain» som bildet (viewBox = bildets størrelse, xMidYMid meet), så hatten lander riktig uansett kortstørrelse.

type Crown = { width: number; height: number; x: number; y: number };

function useCrown(src: string): Crown | null {
  const [crown, setCrown] = useState<Crown | null>(null);
  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.src = src;
    img.decode().then(() => {
      if (cancelled) return;
      const { naturalWidth: w, naturalHeight: h } = img;
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.drawImage(img, 0, 0);
      const data = ctx.getImageData(0, 0, w, h).data;
      const solid = (x: number, y: number) => data[(y * w + x) * 4 + 3] > 60;
      let top = -1;
      for (let y = 0; y < h && top < 0; y++) {
        for (let x = 0; x < w; x++) if (solid(x, y)) { top = y; break; }
      }
      if (top < 0) return;
      // Midten av de øverste radene, så én hårtust ikke drar hatten til siden
      let sum = 0;
      let count = 0;
      for (let y = top; y < Math.min(h, top + 12); y++) {
        for (let x = 0; x < w; x++) if (solid(x, y)) { sum += x; count++; }
      }
      setCrown({ width: w, height: h, x: sum / count, y: top });
    }).catch(() => {});
    return () => { cancelled = true; };
  }, [src]);
  return crown;
}

type Hat = { x: number; y: number; width: number; height: number; rotate: number };

// Festhatt med prikker, sikksakk, kant og dusk, med midten av kanten i (x, y). Tegnet i full størrelse i stedet for
// skalert, så strekene og dusken ikke blir strukket når hatten er bred og lav.
function PartyHat({ x, y, width, height, rotate }: Hat) {
  const clipId = useId();
  const sx = width / 72;
  const sy = height / 96;
  const g = Math.sqrt(sx * sy);
  const stroke = 3 * Math.sqrt(g);
  const w = width / 2;
  const cone = `M${-w} 0 L0 ${-height} L${w} 0 Q0 ${12 * sy} ${-w} 0 Z`;
  const brim = `M${-w - 2 * sx} 0 Q0 ${13 * sy} ${w + 2 * sx} 0`;
  const zigY = -28 * sy;
  const zig = Array.from({ length: 9 }, (_, i) => `${(-40 + i * 10) * sx},${zigY - (i % 2) * 8 * sy}`).join(' ');
  const dots = [[-14, -14], [12, -22], [-4, -40], [10, -58], [-8, -70], [20, -6], [-24, -4]];
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`} stroke="#000" strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <clipPath id={clipId}>
          <path d={cone} />
        </clipPath>
      </defs>
      <path d={cone} fill="#f472b6" strokeWidth={stroke} />
      <g clipPath={`url(#${clipId})`} stroke="none">
        {dots.map(([cx, cy]) => (
          <circle key={`${cx},${cy}`} cx={cx * sx} cy={cy * sy} r={4.5 * g} fill="#fde047" />
        ))}
        <polyline points={zig} fill="none" stroke="#fff" strokeWidth={3.5 * g} />
      </g>
      <path d={cone} fill="none" strokeWidth={stroke} />
      {/* Kanten nederst og dusken på toppen */}
      <path d={brim} fill="none" stroke="#fff" strokeWidth={6 * g} />
      <path d={brim} fill="none" strokeWidth={1.5 * Math.sqrt(g)} />
      <circle cx="0" cy={-height - 2 * sy} r={9 * Math.min(g, 2.2)} fill="#fde047" strokeWidth={2.5 * Math.sqrt(g)} />
    </g>
  );
}

// «hat» overstyrer hvor hatten sitter og hvor stor den er, for portretter der toppen av hodet er klippet bort
// (Arild uten caps). Ellers sitter en vanlig hatt på skrå på toppen av hodet.
export function BirthdayDecorations({ src, className, hat }: { src: string; className: string; hat?: Hat }) {
  const crown = useCrown(src);
  if (!crown) return null;
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox={`0 0 ${crown.width} ${crown.height}`}
      preserveAspectRatio="xMidYMid meet"
      className={`pointer-events-none overflow-visible ${className}`}
    >
      <PartyHat {...(hat ?? { x: crown.x, y: crown.y + 24, width: 72, height: 96, rotate: -14 })} />
    </svg>
  );
}
