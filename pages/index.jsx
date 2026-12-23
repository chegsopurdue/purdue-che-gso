import Layout from '../components/Layout'
import PageHeader from '../components/PageHeader'
import AudiencePaths from '../components/AudiencePaths'
import EventList from '../components/EventList'
import ActivitiesGrid from '../components/ActivitiesGrid'
import SymposiumBanner from '../components/SymposiumBanner'
import ProspectiveSection from '../components/ProspectiveSection'
import FeedbackBand from '../components/FeedbackBand'
import { calendar } from '../data/site'
import { fetchEvents } from '../utils/calendar'
import { today } from '../utils/dates'
import prefix from '../utils/prefix'

// To change the main photo, add one to public/images/ and update src and alt.
const mainPhoto = {
  // src: `${prefix}/images/social/additional-4.JPEG`,
  // alt: 'GSO members standing together in front of a park shelter',
  src: `${prefix}/images/hero-bg.jpg`,
}

export default function Home({ events, buildDate }) {
  return (
    <Layout title="Purdue ChE GSO — Chemical Engineering Graduate Student Organization">
      <PageHeader
        title="Chemical Engineering Graduate Student Organization"
        intro="Supporting graduate students in Purdue’s Davidson School of Chemical Engineering."
        photo={mainPhoto}
      />
      <AudiencePaths />
      <FeedbackBand />
      <EventList events={events} buildDate={buildDate} />
      <ActivitiesGrid />
      <SymposiumBanner buildDate={buildDate} />
      <ProspectiveSection />
    </Layout>
  )
}

export async function getStaticProps() {
  return { props: { events: await fetchEvents(calendar.feed), buildDate: today() } }
}
