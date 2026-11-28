// Er det mørkt i Oslo akkurat nå? Regner ut hvor høyt sola står over Oslo og sier at det er mørkt
// når den er mer enn 6° under horisonten, altså etter borgerlig skumring og før borgerlig demring.
// Tilnærmingen (NOAA/«Astronomical Almanac»-formelen) er nøyaktig til omtrent 0,1°, som er godt nok her.
// Siden det er et tidspunkt som sammenlignes, spiller det ingen rolle hvilken tidssone den besøkende er i.
const OSLO_LAT = 59.9139;
const OSLO_LON = 10.7522;
const DARK_BELOW = -6;

const rad = (deg: number) => (deg * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;

/** Solhøyden over Oslo i grader på et gitt tidspunkt. */
export function sunElevationOslo(date: Date): number {
  // Døgn siden J2000.0 (1. januar 2000 kl. 12:00 UTC)
  const n = date.getTime() / 86400000 - 10957.5;
  const meanLongitude = 280.46 + 0.9856474 * n;
  const meanAnomaly = rad(357.528 + 0.9856003 * n);
  const eclipticLongitude = rad(meanLongitude + 1.915 * Math.sin(meanAnomaly) + 0.02 * Math.sin(2 * meanAnomaly));
  const obliquity = rad(23.439 - 0.0000004 * n);

  const rightAscension = Math.atan2(Math.cos(obliquity) * Math.sin(eclipticLongitude), Math.cos(eclipticLongitude));
  const declination = Math.asin(Math.sin(obliquity) * Math.sin(eclipticLongitude));

  const gmstHours = 18.697374558 + 24.06570982441908 * n;
  const hourAngle = rad(gmstHours * 15 + OSLO_LON) - rightAscension;

  const lat = rad(OSLO_LAT);
  return deg(
    Math.asin(Math.sin(lat) * Math.sin(declination) + Math.cos(lat) * Math.cos(declination) * Math.cos(hourAngle))
  );
}

export function isDarkInOslo(date: Date = new Date()): boolean {
  return sunElevationOslo(date) < DARK_BELOW;
}
