import { calendar } from '../data/site'
import { formatDate, useToday } from '../utils/dates'
import styles from './EventList.module.css'

const MAX_UPCOMING = 6
const MAX_RECENT = 3

function Events({ items }) {
  return (
    <ul className={styles.list}>
      {items.map((event) => (
        <li key={`${event.date} ${event.time} ${event.name}`} className={styles.event}>
          <time dateTime={event.date} className={styles.date}>
            {formatDate(event.date, { month: 'short', day: 'numeric' })}
            <span className={styles.weekday}>
              {event.endDate > event.date
                ? `to ${formatDate(event.endDate, { month: 'short', day: 'numeric' })}`
                : formatDate(event.date, { weekday: 'long' })}
            </span>
          </time>
          <div>
            <h3 className={styles.name}>{event.name}</h3>
            {event.place && <p className={styles.detail}>{event.place}</p>}
          </div>
          {event.time && <p className={`${styles.detail} ${styles.time}`}>{event.time}</p>}
        </li>
      ))}
    </ul>
  )
}

/** `events` come from the Google Calendar, sorted by date. See utils/calendar.js. */
export default function EventList({ events, buildDate }) {
  const today = useToday(buildDate)
  const upcoming = events.filter((e) => e.endDate >= today).slice(0, MAX_UPCOMING)
  const recent = events.filter((e) => e.endDate < today).reverse().slice(0, MAX_RECENT)

  return (
    <section className="section" id="events">
      <div className={`wrap ${styles.grid}`}>
        <div>
          <h2>Coming up</h2>
          <p className={styles.intro}>
            Subscribe once and every GSO event lands in your own calendar.
          </p>
          <div className="btns">
            <a href={calendar.subscribe} className="btn">Subscribe on iOS/Outlook</a>
            <a href={calendar.view} target="_blank" rel="noreferrer" className="btn btn-line">
              Open in Google Calendar
            </a>
          </div>
        </div>

        <div>
          {upcoming.length > 0 ? (
            <Events items={upcoming} />
          ) : (
            <>
              <div className={styles.empty}>
                <h3>Nothing on the calendar right now</h3>
                <p>
                  New events show up here within a day of the board adding them.
                  Subscribe and you won’t have to check back.
                </p>
              </div>
              {recent.length > 0 && (
                <>
                  <p className={styles.recent}>Recent events</p>
                  <Events items={recent} />
                </>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  )
}
