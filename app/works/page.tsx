import type { Metadata } from 'next'
import { Projects } from '@/components/Projects'
import { inset, sectionPadding, sectionTitle } from '@/lib/content'

export const metadata: Metadata = { title: 'Works' }

export default function WorksPage() {
  return (
    <section aria-labelledby="works-title" className={`${inset} ${sectionPadding} min-h-svh`}>
      <h1 id="works-title" className={sectionTitle} lang="en">Works</h1>
      <div className="mt-[clamp(44px,5vw,80px)]"><Projects /></div>
    </section>
  )
}
