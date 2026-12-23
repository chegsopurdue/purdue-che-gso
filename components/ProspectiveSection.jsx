import Link from 'next/link'
import Image from 'next/image'
import FirstYearReps from './FirstYearReps'
import prefix from '../utils/prefix'
import styles from './ProspectiveSection.module.css'

export default function ProspectiveSection() {
  return (
    <section className="section" id="prospective">
      <div className={`wrap ${styles.grid}`}>
        <div>
          <h2>Thinking about Purdue?</h2>
          <h3 className={styles.point}>You get a mentor</h3>
          <p className={styles.text}>
            Each new student is paired with a senior student sharing similar
            research interests to ease the transition into grad school.
          </p>
          <h3 className={styles.point}>You meet people right away</h3>
          <p className={styles.text}>
            Block party during orientation week, Ice Cream Social, Game Nights,
            and Exam Treats.
          </p>
          <div className={styles.reps}>
            <FirstYearReps />
          </div>
          <Link href="/prospective" className={`text-link ${styles.more}`}>
            Read the full guide for prospective students
          </Link>
        </div>
        <Image
          src={`${prefix}/images/firstyear/icecream-3.JPEG`}
          alt="Students waving from a table at the Ice Cream Social"
          width={975}
          height={1300}
          className={styles.photo}
        />
      </div>
    </section>
  )
}
