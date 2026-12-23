import { useSyncExternalStore } from 'react'

// Dates are 'YYYY-MM-DD' strings, so they compare correctly with < and >.

/** Today's date in West Lafayette. */
export const today = () =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(new Date())

const noSubscription = () => () => {}

/**
 * The site is a static export, so a page can be read long after it was built.
 * This renders with the build date first, then switches to the visitor's date.
 */
export const useToday = (buildDate) =>
  useSyncExternalStore(noSubscription, today, () => buildDate)

export const formatDate = (date, options) =>
  new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', ...options }).format(new Date(`${date}T00:00:00Z`))

export const longDate = (date) => formatDate(date, { month: 'long', day: 'numeric', year: 'numeric' })

/** 'open' until the deadline, 'closed' until the event is over, then 'past'. */
export const symposiumStatus = ({ date, deadline }, now) =>
  now <= deadline ? 'open' : now <= date ? 'closed' : 'past'
