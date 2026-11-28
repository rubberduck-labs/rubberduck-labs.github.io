// Samme maskindetektor som statistikken i public/t.js: nettlesere styrt av et program (navigator.webdriver),
// hodeløs Chrome, et vindu uten størrelse, grafikk tegnet i programvare (SwiftShader, llvmpipe, typisk for
// virtuelle maskiner i skyen) eller tidssonen UTC (som på servere). Det er typisk AI-agenter og testroboter.
// «?machine» i adressen later som om man er en maskin, så det kan testes.
const SOFTWARE_GPU = /SwiftShader|llvmpipe|softpipe|Software Rasterizer|Mesa OffScreen/i;
const SERVER_TIME_ZONE = /^(Etc\/)?(UTC|GMT|UCT|Universal|Zulu)$/;

function softwareGraphics(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl');
    const info = gl?.getExtension('WEBGL_debug_renderer_info');
    const renderer = info ? String(gl!.getParameter(info.UNMASKED_RENDERER_WEBGL)) : '';
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return SOFTWARE_GPU.test(renderer);
  } catch {
    return false;
  }
}

export function isMachine(): boolean {
  try {
    if (new URLSearchParams(window.location.search).has('machine')) return true;
    if (navigator.webdriver === true) return true;
    if (/HeadlessChrome/.test(navigator.userAgent)) return true;
    if (window.outerWidth === 0 && window.outerHeight === 0 && window.innerWidth > 0) return true;
    if (softwareGraphics()) return true;
    return SERVER_TIME_ZONE.test(Intl.DateTimeFormat().resolvedOptions().timeZone ?? '');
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
