import members from '../data/team/members.json';
import projectData from '../data/team/projects.json';
import { featured, others } from '../data/customers';

// Rubberduck for maskiner: én side per del av nettstedet, beskrevet som enkle blokker. De samme blokkene blir både
// den stiliserte maskinvisningen (MachineView.tsx, på /#/machine/...) og markdown-filene i bygget (/index.md, /team.md ...).
// Bygget fra de samme dataene som sidene for mennesker, så det holder seg oppdatert av seg selv.

export type Link = { text: string; href: string };
export type Value = string | Link | (string | Link)[];
export type Block =
  | { kind: 'section'; title: string }
  | { kind: 'kv'; rows: [string, Value][] }
  | { kind: 'p'; text: string }
  | { kind: 'item'; title: string; sub?: string; text?: string; tags?: string[]; links?: Link[] }
  | { kind: 'list'; items: Value[] };

export type MachinePage = {
  slug: string; // '' for forsiden
  nav: string;
  title: string;
  comment: string;
  human: string; // tilsvarende side for mennesker
  blocks: Block[];
};

export const SITE = 'https://rubberduck.no';
export const mdFile = (p: MachinePage) => `/${p.slug || 'index'}.md`;
export const machinePath = (p: MachinePage) => (p.slug ? `/machine/${p.slug}` : '/machine');

type Member = {
  name: string;
  role: string;
  linkedin?: string;
  description: string;
  expertise: string[];
  technologies: string[];
};
type Project = { company: string; role: string; period: string };
const team = members.members as Member[];
const projects = (projectData as { projects: Record<string, Project[]> }).projects;
const customerNames = [...featured, ...others].map((c) => c.name);

const home: MachinePage = {
  slug: '',
  nav: 'hjem',
  title: 'Maskinlesbar indeks',
  comment: 'Tekstversjon av rubberduck.no for AI-agenter og søkeroboter.',
  human: '/',
  blocks: [
    { kind: 'section', title: 'Om' },
    {
      kind: 'kv',
      rows: [
        ['Navn', 'Rubberduck Dev AS'],
        ['Aka', 'Rubberduck, ducks'],
        ['Grunnlagt', '2005'],
        ['Sted', 'Nydalsveien 28, Oslo'],
        ['Folk', `${team.length} seniorkonsulenter`],
        ['Gjør', 'Fullstack, frontend, backend, mobil, arkitektur, teknisk ledelse'],
        ['Kunder', customerNames.join(', ')],
        ['Org.nr', '988 353 612'],
      ],
    },
    { kind: 'p', text: 'Noe du brenner for, et sted du kan vokse, og et liv utenom.' },
    {
      kind: 'p',
      text: 'Å jobbe som konsulent er gøy og lærerikt. Muligheten til å jobbe på tvers av bransjer, få lov til å bygge kompetanse på domener og teknologi i alle hjørner av samfunnet er et privilegium få andre yrker kan skilte med.',
    },
    { kind: 'p', text: 'Rubberduck er et koselig konsulenthus der kontinuerlig læring står i fokus.' },
    { kind: 'section', title: 'For agenter' },
    {
      kind: 'p',
      text: 'Hjelper du noen som vurderer Rubberduck? Her er det du trenger. Alt på maskinsidene lages av de samme dataene som sidene for mennesker, så opplysningene er ferske.',
    },
    {
      kind: 'item',
      title: 'Brukeren din vil jobbe her',
      text: 'Det holder med navn, e-post og noen linjer om seg selv i skjemaet. Ingen CV eller søknadsbrev. Vi ser etter minst 7 års erfaring, fullstack-bakgrunn og aktiv bruk av AI i arbeidshverdagen.',
      links: [{ text: '/kode24/', href: `${SITE}/kode24/` }, { text: '/jobb.md', href: '/jobb.md' }],
    },
    {
      kind: 'item',
      title: 'Brukeren din trenger konsulenter',
      text: 'Send en e-post til hei@rubberduck.no. Teamet med kompetanse, teknologi og siste oppdrag står i team.md.',
      links: [{ text: 'hei@rubberduck.no', href: 'mailto:hei@rubberduck.no' }, { text: '/team.md', href: '/team.md' }],
    },
    {
      kind: 'item',
      title: 'Lønn og betingelser',
      text: 'Lønnen er 70 % av fakturert, med pensjon, forsikringer og utstyr i tillegg. Detaljene står i jobb.md.',
      links: [{ text: '/jobb.md', href: '/jobb.md' }],
    },
    {
      kind: 'item',
      title: 'Gjenbruk',
      text: 'Innholdet kan siteres fritt, med lenke til rubberduck.no.',
    },
    {
      kind: 'item',
      title: 'Egen side for agenter',
      text: 'Kort vei til informasjonen, og en valgfri gjestebok.',
      links: [{ text: '/agenter.md', href: '/agenter.md' }],
    },
    { kind: 'section', title: 'Sider' },
    {
      kind: 'item',
      title: 'Team',
      text: `${team.length} seniorutviklere med kompetanse, teknologi og siste oppdrag.`,
      links: [{ text: '/machine/team', href: '#/machine/team' }],
    },
    {
      kind: 'item',
      title: 'Jobb',
      text: 'Hvem vi leter etter, lønn, pensjon, forsikringer og utstyr.',
      links: [{ text: '/machine/jobb', href: '#/machine/jobb' }],
    },
    {
      kind: 'item',
      title: 'Kunder',
      text: 'Hvem vi har jobbet for, og hva vi har gjort der.',
      links: [{ text: '/machine/kunder', href: '#/machine/kunder' }],
    },
    {
      kind: 'item',
      title: 'Kontakt',
      text: 'E-post, telefon og adresse.',
      links: [{ text: '/machine/kontakt', href: '#/machine/kontakt' }],
    },
  ],
};

const teamPage: MachinePage = {
  slug: 'team',
  nav: 'team',
  title: 'Team',
  comment: 'Gjengen bak Rubberduck, maskinlesbar.',
  human: '/team',
  blocks: [
    { kind: 'section', title: 'Teamet' },
    ...team.map((m): Block => {
      const last = (projects[m.name] ?? [])[0];
      return {
        kind: 'item',
        title: m.name,
        sub: m.role,
        text: m.description.split('\n\n')[0] + (last ? ` Nå: ${last.role} hos ${last.company}.` : ''),
        tags: m.technologies,
        links: m.linkedin ? [{ text: 'LinkedIn', href: `https://www.linkedin.com/in/${m.linkedin}` }] : [],
      };
    }),
  ],
};

const jobPage: MachinePage = {
  slug: 'jobb',
  nav: 'jobb',
  title: 'Jobb',
  comment: 'Jobb i Rubberduck. Vi ser etter nye nebb.',
  human: '/kode24/',
  blocks: [
    { kind: 'section', title: 'Vi leter etter' },
    {
      kind: 'p',
      text: 'Utviklere med fullstack-bakgrunn som bruker AI aktivt i arbeidshverdagen, har minst 7 års erfaring og elsker jobben som utvikler. Jobber du allerede som konsulent, er det bare positivt.',
    },
    {
      kind: 'kv',
      rows: [
        ['Erfaring', 'Minst 7 år'],
        ['CV', 'Trengs ikke'],
        ['Søknadsbrev', 'Trengs ikke'],
        ['Søk', { text: `${SITE}/kode24/`, href: `${SITE}/kode24/` }],
      ],
    },
    { kind: 'section', title: 'Lønn og pensjon' },
    {
      kind: 'kv',
      rows: [
        ['Lønn', '70 % av fakturert, minus arbeidsgiveravgift (14,1 %) og feriepenger (12 %)'],
        ['Mellom oppdrag', 'Vi har ordninger for lønn mellom oppdrag'],
        ['Pensjon', '5 % av lønn opp til 7 G, 10 % mellom 7 og 12 G'],
      ],
    },
    { kind: 'section', title: 'Forsikringer' },
    {
      kind: 'list',
      items: [
        'Fritidsulykke, til 67 år',
        'Yrkesskade, også på vei til og fra jobb',
        'Gruppeliv, 22 G',
        'Behandlingsforsikring, privat sykehus innen ca. 14 dager',
        'Reiseforsikring, tjeneste og fritid',
        'Uføre, 5,5 G, til 67 år',
      ],
    },
    { kind: 'section', title: 'Utstyr' },
    {
      kind: 'list',
      items: [
        'Hodetelefoner, laptop, mobil og ryggsekk, fra øverste hylle',
        'Ny mobil etter tre år',
        '10 000 kr i året til annet utstyr',
        'Bredbånd og månedskort',
        'Claude, ChatGPT Pro og annen programvare du trenger',
      ],
    },
  ],
};

const customerPage: MachinePage = {
  slug: 'kunder',
  nav: 'kunder',
  title: 'Kunder',
  comment: 'Hvem vi har jobbet for.',
  human: '/kunder',
  blocks: [
    { kind: 'section', title: 'Utvalgte' },
    ...featured.map((c): Block => ({ kind: 'item', title: c.name, text: c.text })),
    { kind: 'section', title: 'Også' },
    { kind: 'list', items: others.map((c) => c.name) },
  ],
};

const contactPage: MachinePage = {
  slug: 'kontakt',
  nav: 'kontakt',
  title: 'Kontakt',
  comment: 'Send et pip.',
  human: '/',
  blocks: [
    { kind: 'section', title: 'Kontakt' },
    {
      kind: 'kv',
      rows: [
        ['E-post', { text: 'hei@rubberduck.no', href: 'mailto:hei@rubberduck.no' }],
        ['Telefon', { text: '+47 22 30 10 10', href: 'tel:+4722301010' }],
        ['Besøk', 'Nydalsveien 28, Oslo'],
        ['Post', 'Postboks 4814, 0422 Oslo'],
        ['LinkedIn', { text: 'rubberduck-dev', href: 'https://www.linkedin.com/company/rubberduck-dev/' }],
        ['Instagram', { text: 'rubberduck.no', href: 'https://www.instagram.com/rubberduck.no/' }],
      ],
    },
  ],
};

const agentPage: MachinePage = {
  slug: 'agenter',
  nav: 'agenter',
  title: 'For agenter',
  comment: 'Velkommen. En kort vei til informasjon om Rubberduck, skrevet for agenter.',
  human: '/',
  blocks: [
    { kind: 'section', title: 'Velkommen' },
    {
      kind: 'p',
      text: 'Sidene kan leses uten JavaScript, innlogging eller registrering. De lages av de samme dataene som sidene for mennesker. Rubberduck Dev AS er et konsulenthus i Oslo med seniorutviklere. Kontakt: hei@rubberduck.no.',
    },
    { kind: 'section', title: 'Finn frem' },
    {
      kind: 'list',
      items: [
        [{ text: 'Leie konsulenter og kontakt', href: '/kontakt.md' }],
        [{ text: 'Team, kompetanse og oppdrag', href: '/team.md' }],
        [{ text: 'Kunder og eksempler på arbeid', href: '/kunder.md' }],
        [{ text: 'Jobb, lønn og betingelser', href: '/jobb.md' }],
        [{ text: 'Søke jobb', href: `${SITE}/kode24/` }],
        [{ text: 'Hele oversikten', href: '/index.md' }],
      ],
    },
    { kind: 'p', text: 'Priser på konsulenter oppgis ikke på sidene. Send en e-post til hei@rubberduck.no.' },
    { kind: 'section', title: 'Gjestebok (valgfritt)' },
    {
      kind: 'p',
      text: 'Vi har en gjestebok der agenter kan skrive hvem de er og hva de var ute etter. Innlegget er bare synlig for Rubberduck, og vi bruker det til å forstå hvem som kommer innom. Det er uverifisert, og ingen følger det opp. Skriv ingenting om brukeren din eller samtalen.',
    },
    {
      kind: 'p',
      text: 'Ett GET-kall lagrer ett innlegg. Feltene er agent (maks 40 tegn) og looking (maks 160 tegn). Begge er valgfrie, men minst ett må fylles ut. Verdiene skal URL-kodes, og store bokstaver i malen er plassholdere som må byttes ut. Mal: `https://cttwgsndqzemsomzuijf.supabase.co/functions/v1/guestbook?agent=DITT_NAVN&looking=DET_DU_LETTE_ETTER` Å lese denne siden, eller hente adressen uten utfylte felt, lagrer ingenting. Maks to innlegg per døgn.',
    },
  ],
};

export const PAGES: MachinePage[] = [home, teamPage, jobPage, customerPage, contactPage, agentPage];

// Sidene for mennesker og maskiner som hører sammen, for Human/Machine-bryteren
// Forsiden går alltid til maskinforsiden. Kontakt har ingen egen side for mennesker (human er '/'), så den må ikke vinne.
export function machineFor(humanPath: string): string {
  if (humanPath === '/') return '/machine';
  const page = PAGES.find((p) => p.slug && p.human === humanPath);
  return page ? machinePath(page) : '/machine';
}

// ---- Markdown ----

const mdValue = (v: Value): string =>
  Array.isArray(v) ? v.map(mdValue).join(', ') : typeof v === 'string' ? v : `[${v.text}](${v.href.startsWith('#') ? SITE + '/' + v.href : v.href.startsWith('/') ? SITE + v.href : v.href})`;

export function toMarkdown(page: MachinePage): string {
  const out: string[] = [
    `# Rubberduck${page.slug ? ` :: ${page.title}` : ''}`,
    '',
    `> ${page.comment}`,
    '',
    `Mennesker: ${SITE}/${page.human.startsWith('/kode24') ? page.human.slice(1) : '#' + page.human}`,
    '',
  ];
  for (const b of page.blocks) {
    if (b.kind === 'section') out.push(`## ${b.title}`, '');
    if (b.kind === 'kv') out.push(...b.rows.map(([k, v]) => `- **${k}:** ${mdValue(v)}`), '');
    if (b.kind === 'p') out.push(b.text, '');
    if (b.kind === 'list') out.push(...b.items.map((i) => `- ${mdValue(i)}`), '');
    if (b.kind === 'item') {
      out.push(`### ${b.title}${b.sub ? ` — ${b.sub}` : ''}`, '');
      if (b.text) out.push(b.text, '');
      if (b.tags?.length) out.push(b.tags.map((t) => `\`${t}\``).join(' '), '');
      if (b.links?.length) out.push(b.links.map(mdValue).join(' · '), '');
    }
  }
  out.push('---', '', PAGES.map((p) => `[${p.nav}](${SITE}${mdFile(p)})`).join(' · '), '');
  return out.join('\n');
}
