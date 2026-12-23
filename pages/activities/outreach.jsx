// pages/activities/outreach.jsx
import ActivityLayout from '../../components/ActivityLayout'
import Gallery from '../../components/Gallery'
import { photos } from '../../utils/photos'

const gallery = photos('outreach', [
  ['murdock-1.JPEG', 'Three volunteers holding up invisible ink drawings at their table'],
  ['murdock-2.JPEG', 'Volunteers showing a science experiment to a child'],
  ['murdock-3.JPEG', 'The volunteer team in the school gym'],
  ['murdock-4.JPEG', 'Four volunteers in an elementary school classroom'],
])

export default function Outreach() {
  return (
    <ActivityLayout
      title="Outreach"
      photo={gallery.find((p) => p.src.endsWith('murdock-3.JPEG'))}
      intro="The GSO connects Purdue ChE graduate students with the local community through science education and environmental initiatives."
    >
      <div className="actSection">
        <h2>Science Outreach with Local Schools</h2>
        <p>
          The GSO runs an After School Science Education Program with Murdock
          Elementary, providing opportunities for graduate students to interact
          with and teach elementary school students, prepare educational
          materials (videos, posters), and more. Recently, we teamed up with
          graduate organizations from other departments to create short video
          lessons on various scientific concepts for students in K–5 grades.
        </p>
      </div>

      <div className="actSection">
        <h2>Murdock Elementary Science Night</h2>
        <p>
          Graduate students pair up and organize different science experiments
          to demonstrate to elementary school students. A fun, hands-on event
          that inspires young students and gives grad students a chance to
          share their passion for science.
        </p>
      </div>

      <div className="actSection">
        <h2>Photos</h2>
        <Gallery photos={gallery} />
      </div>

    </ActivityLayout>
  )
}
