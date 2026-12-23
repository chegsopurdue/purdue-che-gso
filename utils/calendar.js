import ICAL from 'ical.js'

// Reads the public GSO Google Calendar while the site is being built.
// Visitors get the finished list; their browsers never load this file.

const TIME_ZONE = 'America/New_York'
const MONTHS_AHEAD = 12
const MONTHS_BACK = 12
const KEEP_PAST = 6
const KEEP_UPCOMING = 30

const dateOf = (d) => new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE }).format(d)

/** '10 to 11 AM', '11 AM to 1 PM', or '7 PM' */
function timeRange(start, end) {
  const parts = (d) => {
    const text = new Intl.DateTimeFormat('en-US', {
      timeZone: TIME_ZONE, hour: 'numeric', minute: '2-digit',
    }).format(d)
    const [clock, half] = text.split(/\s/)
    return [clock.replace(':00', ''), half]
  }
  const [from, fromHalf] = parts(start)
  if (end <= start) return `${from} ${fromHalf}`
  const [to, toHalf] = parts(end)
  return fromHalf === toHalf ? `${from} to ${to} ${toHalf}` : `${from} ${fromHalf} to ${to} ${toHalf}`
}

/** 'Happy Hollow Park, 1301 Happy Hollow Rd, …' becomes 'Happy Hollow Park' */
function shortPlace(location) {
  const place = (location ?? '').split(/[,\n]/)[0].trim()
  return /^https?:/i.test(place) ? '' : place
}

function toEvent({ item, startDate, endDate }) {
  const event = { name: item.summary.trim() }
  if (startDate.isDate) {
    // Calendar files give the day after an all-day event as its end
    const last = endDate.clone()
    last.adjust(-1, 0, 0, 0)
    event.date = startDate.toString()
    event.endDate = last.compare(startDate) > 0 ? last.toString() : event.date
    event.sort = event.date
  } else {
    const start = startDate.toJSDate()
    const end = endDate.toJSDate()
    event.date = dateOf(start)
    event.endDate = event.date
    event.time = timeRange(start, end)
    event.sort = `${event.date} ${start.toISOString()}`
  }
  const place = shortPlace(item.location)
  if (place) event.place = place
  return event
}

/** Turns calendar file text into a sorted list of { date, endDate, name, time?, place? }. */
export function parseCalendar(text, now = new Date()) {
  const calendar = new ICAL.Component(ICAL.parse(text))
  const shift = (months) => {
    const d = new Date(now)
    d.setMonth(d.getMonth() + months)
    return d
  }
  const from = shift(-MONTHS_BACK)
  const until = shift(MONTHS_AHEAD)
  const found = []

  const add = (details) => {
    const { item, startDate } = details
    const start = startDate.toJSDate()
    if (start < from || start > until) return
    if (item.component.getFirstPropertyValue('status') === 'CANCELLED') return
    // Google shares private events as "Busy", with no details
    if (!item.summary?.trim() || item.summary.trim() === 'Busy') return
    found.push(toEvent(details))
  }

  for (const component of calendar.getAllSubcomponents('vevent')) {
    const event = new ICAL.Event(component)
    if (event.isRecurrenceException()) continue // handled with the event it changes
    if (!event.isRecurring()) {
      add({ item: event, startDate: event.startDate, endDate: event.endDate })
      continue
    }
    const repeats = event.iterator()
    for (let next = repeats.next(); next && next.toJSDate() <= until; next = repeats.next()) {
      add(event.getOccurrenceDetails(next))
    }
  }

  const today = dateOf(now)
  const events = found
    .sort((a, b) => a.sort.localeCompare(b.sort))
    .map(({ sort, ...event }) => event)
  return [
    ...events.filter((e) => e.endDate < today).slice(-KEEP_PAST),
    ...events.filter((e) => e.endDate >= today).slice(0, KEEP_UPCOMING),
  ]
}

/** Downloads the calendar, trying three times. */
export async function fetchEvents(url) {
  let problem
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(15000) })
      if (!response.ok) throw new Error(`Google answered ${response.status}`)
      return parseCalendar(await response.text())
    } catch (error) {
      problem = error
      if (attempt < 3) await new Promise((resolve) => setTimeout(resolve, attempt * 1000))
    }
  }

  const message = `Could not read the GSO Google Calendar (${problem.message}). Check that it is still public: ${url}`
  // Stop a real build, so the live site keeps its last good list of events
  if (process.env.NODE_ENV === 'production') throw new Error(message)
  console.warn(message)
  return []
}
