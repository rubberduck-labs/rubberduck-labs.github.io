export type TeamMember = {
  name: string;
  image: string;
  role: string;
  linkedin?: string;
  description: string;
  expertise: string[];
  technologies: string[];
  /** Bursdag som «MM-DD», uten år. Den dagen får personen festhatt og ballonger på teamsiden. */
  birthday?: string;
  /** For dem som har caps i portrettet: et bilde der toppen av hodet er klippet bort, og en stor hatt som dekker kanten.
      Brukes på bursdagen og når «party» er på. x og y er midten av hattekanten i bildets piksler. */
  partyHat?: { image: string; x: number; y: number; width: number; height: number; rotate: number };
}

export type Project = {
  company: string;
  role: string;
  period: string;
  description: string;
}
