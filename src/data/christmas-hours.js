// Christmas 2026 opening hours. Read by two components:
//   src/components/ChristmasHours.astro   section on /contact-us/
//   src/components/ChristmasBanner.astro  slim banner on the homepage
//
// Both disappear on their own at SHOW_UNTIL, in two ways:
//   1. At build time — neither component renders once the build runs after it.
//   2. In the browser — an inline script removes the element from that moment,
//      so pages built BEFORE the cutoff stop showing it on time even if the
//      site is not rebuilt. The next build then drops it from the HTML.
//
// SHOW_UNTIL is midnight at the start of Monday 4 January 2027, UK time. The
// UK is on GMT then, so UTC and London agree.
//
// Not in Sanity on purpose: it is a one-off, time-boxed notice. Once it has
// expired, this file and both components can be deleted together.

export const SHOW_UNTIL = '2027-01-04T00:00:00Z';

/** Anchor on /contact-us/ that the homepage banner links to. */
export const SECTION_ID = 'christmas-hours';

/**
 * `date` feeds <time datetime>; `label` and `hours` are the visible text,
 * rendered as "<label>: <hours>". Wording matches the clinic's Christmas
 * poster exactly (full day names, ordinals, "8am - 2pm").
 */
export const CHRISTMAS_HOURS = [
	{ date: '2026-12-24', label: 'Thursday 24th December', hours: '8am - 2pm' },
	{ date: '2026-12-25', label: 'Friday 25th December', hours: 'Closed' },
	{ date: '2026-12-26', label: 'Saturday 26th December', hours: 'Closed' },
	{ date: '2026-12-28', label: 'Monday 28th December', hours: 'Closed' },
	{ date: '2026-12-29', label: 'Tuesday 29th December', hours: '8am - 5pm' },
	{ date: '2026-12-30', label: 'Wednesday 30th December', hours: '7am - 5pm' },
	{ date: '2026-12-31', label: 'Thursday 31st December', hours: '8am - 2pm' },
	{ date: '2027-01-01', label: 'Friday 1st January', hours: 'Closed' },
	{ date: '2027-01-02', label: 'Saturday 2nd January', hours: '8am - 4pm' },
];

/** True while the notice should be shown. Pass a time to test the cutoff. */
export function isChristmasHoursActive(now = Date.now()) {
	return now < Date.parse(SHOW_UNTIL);
}
