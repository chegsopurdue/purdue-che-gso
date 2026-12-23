import Link from 'next/link'
import Image from 'next/image'
import { footerLinks } from '../data/site'
import styles from './Footer.module.css'
import prefix from '../utils/prefix'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="wrap">
        <div className={styles.cols}>
          <div className={styles.brand}>
            <div className={styles.logo}>
              <Image src={`${prefix}/images/gsowhitegold.png`} alt="" width={158} height={72} className={styles.logoImg} />
              Purdue ChE GSO
            </div>
            <p className={styles.tagline}>
              The Graduate Student Organization of the Davidson School of Chemical
              Engineering at Purdue University.
            </p>
          </div>

          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group} className={styles.col}>
              <h2 className={styles.colTitle}>{group}</h2>
              <ul>
                {links.map(({ label, href }) => (
                  <li key={href}>
                    {href.startsWith('/') ? (
                      <Link href={href} className={styles.link}>{label}</Link>
                    ) : (
                      <a
                        href={href}
                        className={styles.link}
                        target={href.startsWith('http') ? '_blank' : undefined}
                        rel={href.startsWith('http') ? 'noreferrer' : undefined}
                      >
                        {label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className={styles.bottom}>
          © {new Date().getFullYear()} Purdue ChE GSO, Davidson School of Chemical Engineering (RSR). West Lafayette, Indiana
        </p>
      </div>
    </footer>
  )
}
