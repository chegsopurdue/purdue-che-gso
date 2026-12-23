import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import Image from 'next/image'
import Layout from '../components/Layout'
import PageHeader from '../components/PageHeader'
import ContactCard from '../components/ContactCard'
import MinutesBand from '../components/MinutesBand'
import { officers } from '../data/site'
import styles from '../styles/About.module.css'

export default function About() {
  const card = useRef(null)
  const [selected, setSelected] = useState(null)

  const open = (officer) => {
    // Fill the card before it opens, so keyboard focus lands inside it
    flushSync(() => setSelected(officer))
    card.current.showModal()
  }

  return (
    <Layout title="About — Purdue ChE GSO">
      <PageHeader
        title="2026–2027 GSO Board"
        intro="The Chemical Engineering Graduate Student Organization represents and supports all graduate students in the Davidson School of Chemical Engineering at Purdue University."
      />
      <section className="section">
        <div className="wrap">
          <ul className={styles.grid}>
            {officers.map((o) => (
              <OfficerCard key={o.email} officer={o} onMore={() => open(o)} />
            ))}
          </ul>
        </div>
      </section>
      <MinutesBand />
      <ContactCard dialogRef={card} officer={selected} />
    </Layout>
  )
}

function OfficerCard({ officer: o, onMore }) {
  return (
    <li className={styles.card}>
      {o.photo ? (
        <Image src={o.photo} alt="" width={520} height={520} className={styles.photo} />
      ) : (
        <div className={`${styles.photo} ${styles.placeholder}`} aria-hidden="true">{o.initials}</div>
      )}

      <div>
        <h2 className={styles.name}>{o.name}</h2>
        {o.pronouns && <p>{o.pronouns}</p>}
        <p className={styles.role}>{o.role}</p>
        {o.email && <a href={`mailto:${o.email}`} className={styles.email}>{o.email}</a>}
        {(o.bio || o.advisor || o.roleDesc) && (
          <button type="button" className={styles.more} aria-haspopup="dialog" onClick={onMore}>
            More<span className="sr-only"> about {o.name}</span>
          </button>
        )}
      </div>
    </li>
  )
}
