import Image from 'next/image'
import { useRef, useState } from 'react'
import styles from './Gallery.module.css'

/** `photos` is a list of { src, alt }. See utils/photos.js. */
export default function Gallery({ photos }) {
  const dialog = useRef(null)
  const [index, setIndex] = useState(null)

  if (!photos || photos.length === 0) return null

  const show = (i) => {
    setIndex(i)
    dialog.current.showModal()
  }
  const step = (by) => setIndex((i) => (i + by + photos.length) % photos.length)
  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') step(1)
    if (e.key === 'ArrowLeft') step(-1)
  }
  const current = index === null ? null : photos[index]

  return (
    <>
      <ul className={styles.grid}>
        {photos.map((photo, i) => (
          <li key={photo.src}>
            <button type="button" className={styles.item} onClick={() => show(i)}>
              <Image src={photo.src} alt={photo.alt} width={600} height={450} className={styles.photo} />
              <span className="sr-only">, open larger</span>
            </button>
          </li>
        ))}
      </ul>

      {/* A native dialog: Escape closes it and focus returns to the photo.
          Each photo's description is its alt text, not a visible caption. */}
      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-label="Photo viewer"
        onClose={() => setIndex(null)}
        onKeyDown={onKeyDown}
        onClick={(e) => { if (!e.target.closest('button, img')) dialog.current.close() }}
      >
        <button type="button" className={`${styles.control} ${styles.close}`} aria-label="Close" onClick={() => dialog.current.close()}>
          <Icon d="M5 5l14 14M19 5L5 19" />
        </button>
        <button type="button" className={`${styles.control} ${styles.prev}`} aria-label="Previous photo" onClick={() => step(-1)}>
          <Icon d="M15 4l-8 8 8 8" />
        </button>
        <figure className={styles.figure} aria-live="polite">
          {current && (
            <Image key={current.src} src={current.src} alt={current.alt} width={1600} height={1200} loading="eager" className={styles.large} />
          )}
        </figure>
        <button type="button" className={`${styles.control} ${styles.next}`} aria-label="Next photo" onClick={() => step(1)}>
          <Icon d="M9 4l8 8-8 8" />
        </button>
      </dialog>
    </>
  )
}

function Icon({ d }) {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
      <path d={d} />
    </svg>
  )
}
