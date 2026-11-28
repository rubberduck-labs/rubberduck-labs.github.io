import { Fragment, useEffect } from 'react';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import { PAGES, machinePath, mdFile, type Block, type Value } from './content';
import { ModeToggle } from './ModeToggle';

// Maskinvisningen: rubberduck.no som en gammel terminal, gult på svart, med en stor ASCII-logo og én side per del
// av nettstedet. Innholdet er det samme som i markdown-filene (content.ts). Inspirert av basement.studio/ai.

const LOGO = [
  '██████╗ ██╗   ██╗██████╗ ██████╗ ███████╗██████╗ ██████╗ ██╗   ██╗ ██████╗██╗  ██╗',
  '██╔══██╗██║   ██║██╔══██╗██╔══██╗██╔════╝██╔══██╗██╔══██╗██║   ██║██╔════╝██║ ██╔╝',
  '██████╔╝██║   ██║██████╔╝██████╔╝█████╗  ██████╔╝██║  ██║██║   ██║██║     █████╔╝ ',
  '██╔══██╗██║   ██║██╔══██╗██╔══██╗██╔══╝  ██╔══██╗██║  ██║██║   ██║██║     ██╔═██╗ ',
  '██║  ██║╚██████╔╝██████╔╝██████╔╝███████╗██║  ██║██████╔╝╚██████╔╝╚██████╗██║  ██╗',
  '╚═╝  ╚═╝ ╚═════╝ ╚═════╝ ╚═════╝ ╚══════╝╚═╝  ╚═╝╚═════╝  ╚═════╝  ╚═════╝╚═╝  ╚═╝',
].join('\n');
const LOGO_COLS = 82;


const YELLOW = '#fde047';
const DIM = 'text-[#fde047]/55';
const link = 'underline underline-offset-[3px] decoration-1 hover:bg-[#fde047] hover:text-black';

function Val({ v }: { v: Value }) {
  if (Array.isArray(v)) {
    return (
      <>
        {v.map((x, i) => (
          <Fragment key={i}>
            {i > 0 && ', '}
            <Val v={x} />
          </Fragment>
        ))}
      </>
    );
  }
  if (typeof v === 'string') return <>{v}</>;
  return v.href.startsWith('#') ? (
    <RouterLink to={v.href.slice(1)} className={link}>{v.text}</RouterLink>
  ) : (
    <a href={v.href} className={link}>{v.text}</a>
  );
}

// «NAVN ........ » med prikker frem til en fast kolonne
const LABEL_COLS = 14;
const leader = (label: string) => `${label} ${'.'.repeat(Math.max(2, LABEL_COLS - label.length))} `;

function Rule({ title }: { title: string }) {
  return (
    <h2 className={`mt-10 mb-4 flex items-center gap-2 ${DIM}`}>
      <span aria-hidden="true">──</span>
      <span>{title}</span>
      <span aria-hidden="true" className="h-px flex-1 bg-[#fde047]/40" />
    </h2>
  );
}

function BlockView({ b }: { b: Block }) {
  switch (b.kind) {
    case 'section':
      return <Rule title={b.title} />;
    case 'kv':
      return (
        <dl className="my-4 space-y-1">
          {b.rows.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[auto_1fr] gap-x-0">
              <dt className={`whitespace-pre ${DIM}`}>{leader(k)}</dt>
              <dd className="min-w-0">
                <Val v={v} />
              </dd>
            </div>
          ))}
        </dl>
      );
    case 'p':
      return <p className="my-4 max-w-[68ch]">{b.text}</p>;
    case 'list':
      return (
        <ul className="my-4 space-y-1">
          {b.items.map((it, i) => (
            <li key={i}>
              <span className={DIM}>- </span>
              <Val v={it} />
            </li>
          ))}
        </ul>
      );
    case 'item':
      return (
        <div className="my-5">
          <h3>
            <span className={DIM}>* </span>
            <span className="underline underline-offset-[3px]">{b.title}</span>
            {b.sub && <span className={DIM}> — {b.sub}</span>}
            {b.links?.map((l) => (
              <Fragment key={l.href}>
                {' '}
                <Val v={l} />
              </Fragment>
            ))}
          </h3>
          {b.text && <p className="mt-1 max-w-[68ch]">{b.text}</p>}
          {b.tags && b.tags.length > 0 && <p className={`mt-1 ${DIM}`}>{b.tags.map((t) => `[${t}]`).join(' ')}</p>}
        </div>
      );
  }
}

export function MachineView() {
  const { pathname, state } = useLocation();
  // Satt når detektoren sendte besøket hit av seg selv (MachineRedirect i App.tsx)
  const auto = (state as { auto?: boolean } | null)?.auto === true;
  const page = PAGES.find((p) => machinePath(p) === pathname) ?? PAGES[0];

  useEffect(() => {
    const title = document.title;
    document.title = `${page.slug ? page.title + ' — ' : ''}Maskinvisning | Rubberduck`;
    return () => {
      document.title = title;
    };
  }, [page]);

  return (
    <div className="machine-screen min-h-screen bg-black font-mono text-[13px] leading-relaxed uppercase sm:text-[14px]" style={{ color: YELLOW }}>
      {/* Skannelinjer over hele skjermen, og et svart teppe som trekkes ned når siden lastes */}
      <div aria-hidden="true" className="machine-scanlines pointer-events-none fixed inset-0 z-[80]" />
      <div aria-hidden="true" className="machine-reveal pointer-events-none fixed inset-0 z-[79] bg-black" />
      {/* key: flimrer på nytt ved hvert sidebytte */}
      <main key={pathname} className="machine-flicker mx-auto max-w-[760px] px-5 pb-16 pt-10 sm:pt-14">
        <h1>
          <RouterLink to="/machine" aria-label="Rubberduck, maskinvisning">
            <pre
              aria-hidden="true"
              className="overflow-hidden leading-[1.05] normal-case"
              style={{
                fontSize: `min(11px, calc((100vw - 2.5rem) / ${LOGO_COLS} / 0.6))`,
                textShadow: '0.6ch 0.35em 0 rgba(253, 224, 71, 0.28)',
              }}
            >
              {LOGO}
            </pre>
          </RouterLink>
        </h1>

        <nav aria-label="Maskinsider" className="mt-6 flex flex-wrap gap-x-4 gap-y-2">
          {PAGES.map((p) => {
            const active = p === page;
            return (
              <RouterLink
                key={p.nav}
                to={machinePath(p)}
                aria-current={active ? 'page' : undefined}
                className={active ? 'bg-[#fde047] px-1 text-black' : link}
              >
                /{p.nav}
              </RouterLink>
            );
          })}
        </nav>

        <p className="mt-6">Rubberduck.no :: {page.title}</p>
        <p className={`mt-4 ${DIM}`}># {page.comment}</p>
        {auto && (
          <p role="status" className="mt-4 border border-[#fde047]/50 px-3 py-2">
            &gt; Hei! Vi ser at du sannsynligvis er en maskin, så vi tok deg med til maskinsidene. Er du et menneske? Trykk «Human» nederst.
          </p>
        )}

        <dl className="my-4 space-y-1">
          <div className="grid grid-cols-[auto_1fr]">
            <dt className={`whitespace-pre ${DIM}`}>{leader('Markdown')}</dt>
            <dd>
              <a href={mdFile(page)} className={link}>{mdFile(page)}</a>
            </dd>
          </div>
          <div className="grid grid-cols-[auto_1fr]">
            <dt className={`whitespace-pre ${DIM}`}>{leader('Menneske')}</dt>
            <dd>
              {page.human.startsWith('/kode24') ? (
                <a href={page.human} className={link}>{page.human}</a>
              ) : (
                <RouterLink to={page.human} className={link}>{page.human === '/' ? '/' : page.human}</RouterLink>
              )}
            </dd>
          </div>
          <div className="grid grid-cols-[auto_1fr]">
            <dt className={`whitespace-pre ${DIM}`}>{leader('Llms')}</dt>
            <dd>
              <a href="/llms.txt" className={link}>/llms.txt</a>
            </dd>
          </div>
        </dl>

        {page.blocks.map((b, i) => (
          <BlockView key={i} b={b} />
        ))}

        {/* Slutten av «filen», som i en terminal */}
        <p className={`mt-14 flex items-center gap-2 ${DIM}`}>
          <span aria-hidden="true" className="h-px flex-1 bg-[#fde047]/40" />
          <span>End of file</span>
          <span aria-hidden="true" className="h-px flex-1 bg-[#fde047]/40" />
        </p>

      </main>
      <footer className="mx-auto flex max-w-[760px] flex-col-reverse gap-4 border-t border-[#fde047]/30 px-5 py-6 sm:flex-row sm:items-center sm:justify-between">
        <p className={DIM}>© {new Date().getFullYear()} Rubberduck Dev AS · Org.nr 988 353 612</p>
        <ModeToggle />
      </footer>
    </div>
  );
}
