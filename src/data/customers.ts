// Kundene som vises på /kunder. Brukes også av maskinversjonen av siden (src/machine/siteMarkdown.ts).
export type Featured = { name: string; logo: string; tall: boolean; text: string };
export type Logo = { name: string; logo: string; tall: boolean };

export const featured: Featured[] = [
  { name: "Posten Bring", logo: "/logos/postenbring.png", tall: true, text: "Vårt samarbeid med Posten strekker seg over flere år og Rubberduck har bistått med å få i havn mange viktige prosjekter, blant annet Pakkeboks som de fleste i Norge har et forhold til. Posten har vunnet prisen som Norges mest innovative selskap opptil flere ganger, og det er den type miljø som våre konsulenter stortrives i." },
  { name: "Eika", logo: "/logos/eika.svg", tall: false, text: "Helt siden Rubberducks oppstart i 2005 har vi hatt konsulenter på plass i Eika. Bank og finans er et veldig spennende og viktig område som har hatt mye utvikling de siste årene. Vi trives veldig godt på Eika, nettopp fordi vi har hatt mulighet til å delta på så mange viktige prosjekter som har formet bankhverdagen til så mange." },
  { name: "Bama", logo: "/logos/bama.svg", tall: false, text: "Frukt og grønt skal fra bonden til butikkhyllene, og de digitale systemene må henge med. Siden 2025 har vi vært med på å bygge skyplattformen Bama skal bygge videre på, fra design til ferdig løsning." },
  { name: "SpareBank 1", logo: "/logos/sparebank1.svg", tall: false, text: "I SB1 Bedrift finner bedriftskundene i hele SpareBank 1-alliansen bank, pensjon, forsikring og regnskap på ett sted. Vi har vært med på å bygge løsningen hos SpareBank 1 Utvikling siden 2024. Vi trives med å bygge noe så mange bruker, og som må fungere hver eneste dag." },
];

export const others: Logo[] = [
  { name: "Avinor", logo: "/logos/avinor.svg", tall: false },
  { name: "DNB", logo: "/logos/dnb.svg", tall: false },
  { name: "Forbrukerrådet", logo: "/logos/forbrukerradet.svg", tall: false },
  { name: "Kahoot!", logo: "/logos/kahoot.svg", tall: false },
  { name: "NAV", logo: "/logos/nav.svg", tall: false },
  { name: "Norsk Gjenvinning", logo: "/logos/norskgjenvinning.png", tall: true },
  { name: "SSB", logo: "/logos/ssb.png", tall: false },
  { name: "Tine", logo: "/logos/tine.svg", tall: false },
  { name: "Telenor", logo: "/logos/telenor.svg", tall: false },
  { name: "Yr.no / NRK", logo: "/logos/yr.svg", tall: true },
];
