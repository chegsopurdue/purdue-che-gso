import Link from 'next/link'
import Image from 'next/image'
import { symposium } from '../data/site'
import { longDate, symposiumStatus, useToday } from '../utils/dates'
import prefix from '../utils/prefix'
import styles from './SymposiumBanner.module.css'

export default function SymposiumBanner({ buildDate }) {
  const status = symposiumStatus(symposium, useToday(buildDate))

  return (
    <section className={styles.banner}>
      <Image
        src={`${prefix}/images/symposium/photo-5.jpg`}
        alt="The Forney Hall atrium full of people at the symposium poster session"
        width={1500}
        height={1000}
        className={styles.photo}
      />
      <div className={styles.content}>
        <h2>Graduate Research Symposium</h2>
        <p className={styles.sub}>
          Our flagship event: student research seminars, keynote speeches, and a
          poster showcase. Open to all ChE graduate students.
        </p>
        <p className={styles.when}>
          The {symposium.ordinal} annual symposium {status === 'past' ? 'was' : 'is'} {longDate(symposium.date)}.
        </p>
        <Link href="/symposium" className="btn">Symposium details</Link>
      </div>
    </section>
  )
}
