import Image from 'next/image'
import { officers } from '../data/site'
import styles from './FirstYearReps.module.css'

// Picked by role, so this updates with the officers list in data/site.js
const reps = officers.filter((o) => o.role === 'First-Year Representative')

export default function FirstYearReps() {
  if (reps.length === 0) return null

  return (
    <div>
      <h3>Ask a first-year rep</h3>
      <ul className={styles.list}>
        {reps.map((rep) => (
          <li key={rep.email} className={styles.rep}>
            {rep.photo && <Image src={rep.photo} alt="" width={168} height={168} className={styles.photo} />}
            <div>
              <strong className={styles.name}>{rep.name}</strong>
              <a href={`mailto:${rep.email}`} className={styles.email}>{rep.email}</a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
