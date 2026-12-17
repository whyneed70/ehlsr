import type { Metadata } from 'next'
import { Asset } from '@/components/Asset'
import { cardTitle, history, inset, sectionPadding, sectionTitle } from '@/lib/content'
import { BlurText } from '@/components/BlurText'

export const metadata: Metadata = { title: 'About' }

export default function AboutPage() {
  return (
    <section className={`relative min-h-[73svh] ${sectionPadding}`} aria-labelledby="about-title">
      <div className={`relative ${inset}`}>
        <BlurText as="h1" id="about-title" className={sectionTitle} lang="en">About</BlurText>
        <dl className="mt-[clamp(56px,8vw,128px)]">
          {history.map(({ title, dates, detail }, index) => (
            <div key={title} className="relative py-8 first:pt-0 last:pb-0 sm:grid sm:grid-cols-[29.57%_21.04%_1fr] sm:items-center sm:gap-[3.333vw] sm:py-[clamp(36px,4vw,64px)]">
              {index > 0 && <div className="absolute inset-x-0 top-0 overflow-hidden"><Asset file="ff056e3c40a83f2c.svg" className="max-w-none" fallback={<span className="block border-t border-[#dfdfe1]" />} /></div>}
              <dt className={`${cardTitle} leading-tight whitespace-pre-line`} lang="en">{title}</dt>
              <dd className="mt-1 text-slate-copy sm:mt-0">{dates}</dd>
              <dd className="mt-2 leading-normal whitespace-pre-line text-slate-copy sm:mt-0">{detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
