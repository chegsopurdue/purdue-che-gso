import Link from 'next/link'
import styles from './AudiencePaths.module.css'

const paths = [
  { who: 'Current students', what: 'See what’s coming up', href: '#events' },
  { who: 'Prospective students', what: 'Find more information', href: '#prospective' },
  { who: 'GSO Symposium', what: 'Showcasing the best of our research', href: '/symposium' },
]

export default function AudiencePaths() {
  return (
    <nav className={styles.band} aria-label="Start here">
      <ul className={`wrap ${styles.list}`}>
        {paths.map((path) => (
          <li key={path.who}>
            <Link href={path.href} className={styles.link}>
              <span>
                <strong className={styles.who}>{path.who}</strong>
                {path.what}
              </span>
              <svg width="22" height="16" viewBox="0 0 22 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M0 8h20M13 1l7 7-7 7" />
              </svg>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
