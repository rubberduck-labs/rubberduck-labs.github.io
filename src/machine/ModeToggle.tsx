import { useLocation, useNavigate } from 'react-router-dom';
import { PAGES, machineFor, machinePath } from './content';
import { rememberHuman } from './isMachine';

// Human/Machine-bryteren nederst i bunnteksten (og nederst i maskinvisningen), som hos basement.studio. Bytter mellom siden for mennesker
// og den tilsvarende maskinsiden (forsiden ↔ /machine, /team ↔ /machine/team ...).
export function ModeToggle() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const machine = pathname === '/machine' || pathname.startsWith('/machine/');

  const toHuman = () => {
    rememberHuman();
    if (!machine) return;
    const page = PAGES.find((p) => machinePath(p) === pathname);
    const human = page?.human ?? '/';
    if (human.startsWith('/kode24')) window.location.href = human;
    else navigate(human);
  };

  const btn = 'px-3 py-1.5 rounded-full uppercase transition-colors';
  return (
    <nav
      aria-label="Human eller maskin"
      className="inline-flex w-max items-center gap-1 rounded-full border border-white/25 bg-black p-1 font-mono text-[11px] font-semibold uppercase tracking-wide text-white"
    >
      <button type="button" aria-pressed={!machine} onClick={toHuman} className={`${btn} ${machine ? 'text-white hover:bg-white/10' : 'bg-white text-black'}`}>
        Human
      </button>
      <button
        type="button"
        aria-pressed={machine}
        onClick={() => !machine && navigate(machineFor(pathname))}
        className={`${btn} ${machine ? 'bg-[#fde047] text-black' : 'text-[#fde047] hover:bg-white/10'}`}
      >
        Machine
      </button>
    </nav>
  );
}
