'use client'

import dynamic from 'next/dynamic'

const NextStudio = dynamic(
  () => import('next-sanity/studio').then((mod) => mod.NextStudio),
  {
    ssr: false,
  }
)

export default function StudioPage() {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const config = require('../../../../sanity.config').default

  return <NextStudio config={config} />
}
