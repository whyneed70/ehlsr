import type { Metadata } from 'next'
import { Projects } from '@/components/Projects'
import { inset, sectionPadding, sectionTitle } from '@/lib/content'
import { BlurText } from '@/components/BlurText'

export const metadata: Metadata = { title: 'Works' }

export default function WorksPage() {
  return (
    <section aria-labelledby="works-title" className={`${inset} ${sectionPadding} min-h-svh`}>
      <BlurText as="h1" id="works-title" className={sectionTitle} lang="en">Works</BlurText>
      <div className="mt-[clamp(44px,5vw,80px)]"><Projects /></div>
    </section>
  )
}
