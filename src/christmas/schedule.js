// When the Christmas theme shows. Outside this window the site is the normal portfolio and
// none of the Christmas code, styles or images are even downloaded.
export const START = '2026-12-23T22:00:00+05:30' // IST
export const END = '2026-12-26T00:00:00+05:30' // IST: through the end of Christmas Day

// 'auto' = follow the dates above · 'off' = switch back right now · 'on' = keep it on
export const MODE = 'auto'

// Preview any time by adding ?christmas=on or ?christmas=off to the URL.
export function christmasOn(now = Date.now()) {
  const q = new URLSearchParams(window.location.search).get('christmas')
  if (q === 'on' || q === 'off') return q === 'on'
  if (MODE !== 'auto') return MODE === 'on'
  return now >= Date.parse(START) && now < Date.parse(END)
}
