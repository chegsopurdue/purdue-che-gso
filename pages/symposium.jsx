import { Fragment } from 'react'
import Image from 'next/image'
import Layout from '../components/Layout'
import PageHeader from '../components/PageHeader'
import Gallery from '../components/Gallery'
import { symposium } from '../data/site'
import { formatDate, longDate, symposiumStatus, today, useToday } from '../utils/dates'
import { photos } from '../utils/photos'
import prefix from '../utils/prefix'
import styles from '../styles/Symposium.module.css'

const { contact, venue } = symposium
const { officer } = contact

const gallery = photos('symposium', [
  ['photo-1.jpg', 'Visitors reading research posters in the atrium'],
  ['photo-2.jpg', 'Guests at a dinner table under string lights'],
  ['photo-3.jpg', 'The poster session seen from the floor above'],
  ['photo-4.jpg', 'Attendees talking between rows of posters'],
  ['photo-5.jpg', 'A crowded poster session in the Forney Hall atrium'],
  ['photo-6.jpg', 'Guests standing and talking at an evening reception'],
  ['photo-7.jpg', 'A student explaining a research poster to visitors'],
  ['photo-8.jpg', 'Dinner tables set in a hall with timber beams'],
])

export default function Symposium({ buildDate }) {
  const status = symposiumStatus(symposium, useToday(buildDate))
  const year = symposium.date.slice(0, 4)
  const mailto = `mailto:${contact.email}`

  return (
    <Layout
      title="Graduate Research Symposium — Purdue ChE GSO"
      description="Companies meet Purdue chemical engineering graduate students at the annual Graduate Research Symposium. Schedule, cost, and registration."
    >
      <PageHeader
        title="Graduate Research Symposium"
        photo={{ src: `${prefix}/images/symposium/photo-5.jpg`, alt: 'A student explaining a research poster to visitors' }}
      >
        <p className={styles.date}>
          {status === 'past'
            ? `The ${symposium.ordinal} annual symposium was ${longDate(symposium.date)}`
            : `${symposium.ordinal} annual: ${formatDate(symposium.date, { weekday: 'long' })}, ${longDate(symposium.date)}`}
        </p>
        {status === 'open' && (
          <>
            <a href={symposium.registerUrl} target="_blank" rel="noreferrer" className="btn btn-gold">
              Register your company
            </a>
            <p className={styles.note}>Sign up by {longDate(symposium.deadline)}.</p>
          </>
        )}
        {status === 'closed' && (
          <>
            <a href={mailto} className="btn btn-gold">Email the organizers</a>
            <p className={styles.note}>Registration closed {longDate(symposium.deadline)}.</p>
          </>
        )}
        {status === 'past' && (
          <>
            <a href={mailto} className="btn btn-gold">Ask about the next symposium</a>
            <p className={styles.note}>
              Registration is closed. Contact us and we’ll tell you when the next one opens.
            </p>
          </>
        )}
      </PageHeader>

      <section className={styles.facts} aria-label="Cost and venue">
        <dl className={`wrap ${styles.factsList}`}>
          <div>
            <dt>{status === 'past' ? `Registration in ${year}` : 'Registration'}</dt>
            <dd><strong className={styles.cost}>{symposium.cost}</strong>Paid by credit card</dd>
          </div>
          <div>
            <dt>First time attending?</dt>
            <dd><strong>Ask {officer.name.split(' ')[0]} for a fee waiver</strong>Available to companies attending for the first time</dd>
          </div>
          <div>
            <dt>Where</dt>
            <dd><strong>{venue.name}</strong>In person at {venue.address}</dd>
          </div>
        </dl>
      </section>

      <section className="section">
        <div className={`wrap ${styles.columns}`}>
          <div>
            <h2 className={styles.title}>About the symposium</h2>
            <p>
              The Graduate Research Symposium is an event organized to showcase the research of
              graduate students at Purdue University’s Davidson School of Chemical Engineering
              to industrial representatives. The symposium offers graduating students a venue to
              learn more about the opportunities that your company has to offer.
            </p>

            <h2 className={`${styles.title} ${styles.next}`}>
              {status === 'past' ? `${year} schedule` : 'Tentative schedule'}
            </h2>
            {symposium.schedule.map(({ day, items }) => (
              <Fragment key={day}>
                <h3 className={styles.day}>{day}</h3>
                <ul className={styles.schedule}>
                  {items.map((item) => (
                    <li key={item.event}>
                      <span className={styles.time}>{item.time}</span>
                      <strong>{item.event}</strong>
                    </li>
                  ))}
                </ul>
              </Fragment>
            ))}
          </div>

          <div>
            <h2 className={styles.title}>What’s included</h2>
            <ul className={styles.list}>
              {symposium.includes.map((item) => <li key={item}>{item}</li>)}
            </ul>

            <h2 className={`${styles.title} ${styles.next}`}>Research topics</h2>
            <ul className={styles.list}>
              {symposium.topics.map((topic) => <li key={topic}>{topic}</li>)}
            </ul>

            <h2 className={`${styles.title} ${styles.next}`}>Questions?</h2>
            <div className={styles.contact}>
              <Image src={officer.photo} alt="" width={220} height={260} className={styles.contactPhoto} />
              <div>
                <h3>{officer.name}</h3>
                <p>{contact.title}</p>
                <a href={mailto}>{contact.email}</a>
                <a href={`tel:+1${contact.phone.replace(/\D/g, '')}`}>{contact.phone}</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={`wrap ${styles.gallery}`}>
        <h2 className={styles.title}>Previous symposia</h2>
        <Gallery photos={gallery} />
      </section>
    </Layout>
  )
}

export const getStaticProps = () => ({ props: { buildDate: today() } })
