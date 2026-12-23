import Image from 'next/image'
import styles from './PageHeader.module.css'

/**
 * Top of every page. With `photo` ({ src, alt }) the text sits on black beside
 * the photo. Without one, the text sits on a gold band.
 */
export default function PageHeader({ title, intro, photo, children }) {
  const text = (
    <>
      <h1>{title}</h1>
      {intro && <p className={styles.intro}>{intro}</p>}
      {children}
    </>
  )

  if (!photo) {
    return (
      <div className={styles.plain}>
        <div className="wrap">{text}</div>
      </div>
    )
  }

  return (
    <div className={styles.split}>
      <div className={styles.text}>{text}</div>
      <Image
        src={photo.src}
        alt={photo.alt}
        width={1500}
        height={1000}
        loading="eager"
        fetchPriority="high"
        className={styles.photo}
      />
    </div>
  )
}
