import { useId } from 'react';

// Pyntede påskeegg i pastell, med svart strek som tegningen av utvikleren. Brukes rundt på siden i påskemodus.
// Hvert egg er tegnet i en 40 × 52-rute; mønsteret er klippet til eggformen.
const EGG = 'M20 2 C31 2 38 20 38 32 C38 44 30 50 20 50 C10 50 2 44 2 32 C2 20 9 2 20 2 Z';

const VARIANTS = {
  pink: { base: '#f9a8d4', accent: '#fff', dots: '#fde047' },
  blue: { base: '#93c5fd', accent: '#fff', dots: '#f9a8d4' },
  yellow: { base: '#fde68a', accent: '#4ade80', dots: '#c4b5fd' },
  mint: { base: '#a7f3d0', accent: '#fff', dots: '#f9a8d4' },
  lilac: { base: '#c4b5fd', accent: '#fde047', dots: '#fff' },
} as const;

export type EggVariant = keyof typeof VARIANTS;

export function EasterEgg({
  variant,
  className = '',
  style,
}: {
  variant: EggVariant;
  className?: string;
  style?: React.CSSProperties;
}) {
  const clipId = useId();
  const c = VARIANTS[variant];
  return (
    <svg viewBox="0 0 40 52" aria-hidden="true" focusable="false" className={`pointer-events-none ${className}`} style={style}>
      <defs>
        <clipPath id={clipId}>
          <path d={EGG} />
        </clipPath>
      </defs>
      <path d={EGG} fill={c.base} />
      <g clipPath={`url(#${clipId})`} strokeLinecap="round" strokeLinejoin="round">
        {/* Hvert egg har sitt eget mønster: sikksakk, striper, bølger eller prikker */}
        {variant === 'pink' && (
          <>
            <polyline points="0,30 5,24 10,30 15,24 20,30 25,24 30,30 35,24 40,30" fill="none" stroke={c.accent} strokeWidth="3" />
            {[10, 20, 30].map((x) => <circle key={x} cx={x} cy="14" r="2" fill={c.dots} />)}
          </>
        )}
        {variant === 'blue' && (
          <>
            <rect x="0" y="18" width="40" height="3.5" fill={c.accent} />
            <rect x="0" y="34" width="40" height="3.5" fill={c.accent} />
            {[8, 16, 24, 32].map((x) => <circle key={x} cx={x} cy="27.8" r="1.8" fill={c.dots} />)}
          </>
        )}
        {variant === 'yellow' && (
          <>
            <polyline points="0,22 5,28 10,22 15,28 20,22 25,28 30,22 35,28 40,22" fill="none" stroke={c.accent} strokeWidth="3" />
            <rect x="0" y="36" width="40" height="3" fill={c.dots} />
            <rect x="0" y="12" width="40" height="3" fill={c.dots} />
          </>
        )}
        {variant === 'mint' && (
          [[12, 14], [24, 12], [8, 26], [20, 24], [32, 26], [14, 38], [26, 38]].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="2.2" fill={c.accent} />
          ))
        )}
        {variant === 'lilac' && (
          <>
            <path d="M0 28 Q5 23 10 28 T20 28 T30 28 T40 28" fill="none" stroke={c.accent} strokeWidth="3" />
            <path d="M0 18 Q5 13 10 18 T20 18 T30 18 T40 18" fill="none" stroke={c.dots} strokeWidth="2" />
            <path d="M0 38 Q5 33 10 38 T20 38 T30 38 T40 38" fill="none" stroke={c.dots} strokeWidth="2" />
          </>
        )}
      </g>
      <path d={EGG} fill="none" stroke="#000" strokeWidth="2" />
    </svg>
  );
}
