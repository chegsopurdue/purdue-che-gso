import Image from 'next/image'
import styles from './ContactCard.module.css'

/**
 * Pop-up contact card for a board member. The parent opens it with
 * dialogRef.current.showModal(). Escape, Close, or a click outside closes it.
 */
export default function ContactCard({ dialogRef, officer: o }) {
  const close = (e) => e.currentTarget.closest('dialog').close()

  return (
    <dialog
      ref={dialogRef}
      className={styles.card}
      aria-labelledby="contact-card-name"
      onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close() }}
    >
      {o && (
        <div className={styles.inner}>
          <div className={styles.side}>
            {o.photo ? (
              <Image key={o.photo} src={o.photo} alt="" width={520} height={650} loading="eager" className={styles.photo} />
            ) : (
              <div className={`${styles.photo} ${styles.placeholder}`} aria-hidden="true">{o.initials}</div>
            )}
          </div>

          <div className={styles.body}>
            <div className={styles.heading}>
              <h2 id="contact-card-name" className={styles.name}>{o.name}</h2>
              {o.pronouns && <p>{o.pronouns}</p>}
              <p className={styles.role}>{o.role}</p>
            </div>

            <dl className={styles.facts}>
              {o.email && (
                <div>
                  <dt>Email</dt>
                  <dd><a href={`mailto:${o.email}`}>{o.email}</a></dd>
                </div>
              )}
              {o.advisor && (
                <div>
                  <dt>Advisor</dt>
                  <dd>{o.advisor}</dd>
                </div>
              )}
            </dl>

            {o.bio && <p className={styles.bio}>{o.bio}</p>}
            {o.roleDesc && <p className={styles.bio}>{o.roleDesc}</p>}
          </div>

          <button type="button" className={styles.close} onClick={close}>Close</button>
        </div>
      )}
    </dialog>
  )
}
