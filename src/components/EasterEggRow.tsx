import { EasterEgg } from './EasterEgg';

// Påskeegg som ligger på overkanten av bunnteksten i påskemodus, på alle sider. Raden har ingen høyde,
// så eggene legger seg oppå kanten uten å flytte noe. Noen av dem skjules på smale skjermer.
export function EasterEggRow() {
  return (
    <div aria-hidden="true" className="pointer-events-none relative z-10 h-0">
      <EasterEgg variant="pink" className="absolute bottom-[-6px] left-[6%] w-9 rotate-[-12deg]" />
      <EasterEgg variant="mint" className="absolute bottom-[-4px] left-[calc(6%+30px)] w-7 rotate-[18deg]" />
      <EasterEgg variant="yellow" className="absolute bottom-[-6px] left-[42%] w-8 rotate-[8deg] max-sm:hidden" />
      <EasterEgg variant="lilac" className="absolute bottom-[-6px] right-[8%] w-10 rotate-[-6deg]" />
      <EasterEgg variant="blue" className="absolute bottom-[-4px] right-[calc(8%+34px)] w-7 rotate-[14deg] max-sm:hidden" />
    </div>
  );
}
