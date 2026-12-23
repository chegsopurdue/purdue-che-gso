import Layout from './Layout'
import PageHeader from './PageHeader'

/** Shared layout for /activities/* pages. `photo` is { src, alt }. */
export default function ActivityLayout({ title, intro, photo, children }) {
  return (
    <Layout title={`${title} — Purdue ChE GSO`} description={intro}>
      <PageHeader title={title} intro={intro} photo={photo} />
      <div className="section">
        <div className="wrap">{children}</div>
      </div>
    </Layout>
  )
}
