// Samme maskindetektor som statistikken i public/t.js: nettlesere styrt av et program (navigator.webdriver),
// hodeløs Chrome, eller et vindu uten størrelse. Det er typisk AI-agenter og testroboter som leser siden.
// «?machine» i adressen later som om man er en maskin, så det kan testes.
export function isMachine(): boolean {
  try {
    if (new URLSearchParams(window.location.search).has('machine')) return true;
    if (navigator.webdriver === true) return true;
    if (/HeadlessChrome/.test(navigator.userAgent)) return true;
    return window.outerWidth === 0 && window.outerHeight === 0 && window.innerWidth > 0;
  } catch {
    return false;
  }
}

// Har den besøkende valgt «Human» selv, sendes de ikke til maskinsiden igjen i dette besøket.
const KEY = 'rd-mode';
export const choseHuman = () => {
  try {
    return sessionStorage.getItem(KEY) === 'human';
  } catch {
    return false;
  }
};
export const rememberHuman = () => {
  try {
    sessionStorage.setItem(KEY, 'human');
  } catch {
    /* privat modus o.l. */
  }
};
