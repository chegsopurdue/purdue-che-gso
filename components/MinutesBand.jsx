import { meetingMinutes } from '../data/site'
import styles from './FeedbackBand.module.css' // same look as the feedback band

export default function MinutesBand() {
  return (
    <section className={styles.band}>
      <div className={`wrap ${styles.row}`}>
        <div>
          <h2 className={styles.title}>Meeting minutes</h2>
          <p>See what the board has been discussing.</p>
        </div>
        <a href={meetingMinutes} target="_blank" rel="noreferrer" className="btn">Read the minutes</a>
      </div>
    </section>
  )
}
