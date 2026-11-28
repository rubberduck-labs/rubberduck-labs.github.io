import { useSyncExternalStore } from 'react';

// Festmodus fra terminalkommandoen «party»: alle på teamsiden får festhatt. Varer bare dette besøket.
let party = false;
const listeners = new Set<() => void>();

export function setParty(on: boolean) {
  party = on;
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useParty(): boolean {
  return useSyncExternalStore(subscribe, () => party);
}
