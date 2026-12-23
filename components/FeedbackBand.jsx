import { feedbackForm } from '../data/site'
import styles from './FeedbackBand.module.css'

export default function FeedbackBand() {
  return (
    <section className={styles.band}>
      <div className={`wrap ${styles.row}`}>
        <div>
          <h2 className={styles.title}>Something the GSO should know?</h2>
          <p>The feedback form is anonymous.</p>
        </div>
        <a href={feedbackForm} target="_blank" rel="noreferrer" className="btn">Give anonymous feedback</a>
      </div>
    </section>
  )
}
