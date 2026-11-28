import { Command } from './types';
import { setParty } from '../hooks/useParty';

// «party on» (eller bare «party») gir alle på teamsiden og utvikleren på forsiden festhatt, som i Wayne's World.
// «party off» tar dem av igjen.
export const partyCommand: Command = {
  name: 'party',
  description: 'Party hats for the whole team (party on / party off)',
  execute: async (args, { setLines }) => {
    const off = args[0]?.toLowerCase() === 'off';
    setParty(!off);
    setLines((prev) => [...prev, { content: off ? 'Party off.' : 'Party on 🤘', type: 'output' }]);
  },
};
