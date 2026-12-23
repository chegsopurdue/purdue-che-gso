import Head from 'next/head'
import Navbar from './Navbar'
import Footer from './Footer'

const DEFAULT_DESCRIPTION =
  'The Graduate Student Organization of the Davidson School of Chemical Engineering at Purdue University.'

export default function Layout({ title, description = DEFAULT_DESCRIPTION, children }) {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
      </Head>
      <a className="skip" href="#main">Skip to content</a>
      <Navbar />
      <main id="main">{children}</main>
      <Footer />
    </>
  )
}
