import Link from 'next/link'
import Image from 'next/image'
import { activities } from '../data/site'
import styles from './ActivitiesGrid.module.css'

export default function ActivitiesGrid() {
  return (
    <section className={`wrap ${styles.section}`}>
      <h2>What we do</h2>
      <ul className={styles.grid}>
        {activities.map((act) => (
          <li key={act.name}>
            <Link href={act.href} className={styles.link}>
              <Image src={act.photo} alt={act.alt} width={900} height={600} className={styles.photo} />
              <div>
                <h3 className={styles.name}>{act.name}</h3>
                <p className={styles.desc}>{act.desc}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
