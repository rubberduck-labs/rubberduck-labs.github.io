// Har noen bursdag i dag? Datoen regnes i Oslo-tid, så alle besøkende ser hatten samme dag.
const osloMonthDay = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Oslo', month: '2-digit', day: '2-digit' });

/** birthday er «MM-DD». */
export function isBirthdayToday(birthday: string | undefined, now: Date = new Date()): boolean {
  if (!birthday) return false;
  return osloMonthDay.format(now) === birthday;
}
