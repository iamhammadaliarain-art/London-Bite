// The campaign uses Asia/Karachi calendar time, independent of device timezone.
const pakistanDate = new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Karachi',year:'numeric',month:'2-digit',day:'2-digit'});
const end = Date.parse('2027-01-01T00:00:00+05:00');
const start = Date.parse('2026-12-01T00:00:00+05:00');
export function isFestiveSeasonActive(now=Date.now()):boolean {
 return Number.isFinite(now)&&now>=start&&now<end;
}
export function festiveSeason(now=Date.now()):'christmas'|'new-year'|undefined {
 if(!isFestiveSeasonActive(now))return undefined;
 const day=Number(pakistanDate.formatToParts(now).find(part=>part.type==='day')?.value);
 return day<=25?'christmas':'new-year';
}
export function millisecondsUntilFestiveSunset(now=Date.now()):number {
 return Math.max(0,end-now);
}
