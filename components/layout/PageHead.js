import Head from 'next/head'

const PageHead = ({ headTitle }) => {
  return (
  <>
  <Head>
    <title>
      {headTitle ? headTitle : "Talking Minds – Psychotherapist React Nextjs Template"}
    </title>
    <link href="https://fonts.googleapis.com/css2?family=Open+Sans:ital,wght@0,300..800;1,300..800&display=swap" rel="stylesheet" />
  </Head>
  </>
  )
}

export default PageHead