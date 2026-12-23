// pages/prospective.jsx
import Layout from '../components/Layout'
import PageHeader from '../components/PageHeader'
import FirstYearReps from '../components/FirstYearReps'
import Gallery from '../components/Gallery'
import { photos } from '../utils/photos'

const gallery = photos('firstyear', [
  ['blockparty-1.JPEG', 'Students at picnic tables during the First-Year Block Party'],
  ['blockparty-2.JPEG', 'Students picking up pizza at the block party'],
  ['blockparty-3.JPEG', 'New students smiling across a picnic table'],
  ['picnic-1.JPEG', 'Students filling their plates at a cookout'],
  ['icecream-1.JPEG', 'The Ice Cream Social in the atrium'],
  ['icecream-2.JPEG', 'Students sitting together at the Ice Cream Social'],
  ['icecream-3.JPEG', 'Students waving from a table at the Ice Cream Social'],
  ['icecream-4.JPEG', 'Seven students around a table at the Ice Cream Social'],
])

export default function Prospective() {
  return (
    <Layout title="Prospective Students — Purdue ChE GSO">
      <PageHeader
        title="Prospective Students"
        intro="Everything you need to know about joining the Purdue ChE graduate community."
        photo={gallery.find((p) => p.src.endsWith('blockparty-1.JPEG'))}
      />

      <div className="section">
        <div className="wrap">
          <section className="actSection">
            <h2>Mentor–Mentee Program</h2>
            <p>
              Navigating through a new environment, new campus,
              and new academic pursuits can be challenging. To
              alleviate the transition into graduate school, each
              new student to the department is paired with an
              older student who shares similar research interests
              and background through the <strong>mentor-mentee
              program</strong>. The goal of this program is to
              ensure each student receives a one-on-one
              opportunity to ask questions specifically about the
              research and faculty they are interested in,
              establish connections to researchers, and to find
              new friends through the various activities and
              socials we offer.
            </p>
          </section>

          <section className="actSection">
            <h2>First-Year Events</h2>
            <p>
              The GSO is committed to fostering a community for
              new first-year doctoral students. First-year
              representatives organize events that create
              opportunities for networking of friends and
              colleagues that lasts beyond the years at Purdue!
            </p>
            <h3>First-Year Block Party</h3>
            <p>
              Every year during orientation week, the GSO
              organizes a block party to welcome first-year
              students. New students get to meet each other as
              well as faculty and current students. Games, food,
              and refreshments are provided by the GSO.
            </p>
            <h3>Ice Cream Social</h3>
            <p>
              First-year students are invited to meet with
              upper-year students (mentors) for a break over ice cream.
            </p>
            <h3>Exam Treats</h3>
            <p>
              During the most stressful periods of the first
              semester, the GSO provides treats to students to
              help alleviate exam stress.
            </p>
          </section>

          <section className="actSection">
            <h2>Questions?</h2>
            <FirstYearReps />
          </section>

          <section className="actSection">
            <h2>Photos</h2>
            <Gallery photos={gallery} />
          </section>
        </div>
      </div>
    </Layout>
  )
}
