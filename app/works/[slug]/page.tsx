import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { cardTitle, inset, projects, sectionTitle } from '@/lib/content'

// 작업 상세 틀. Make에 상세 디자인이 아직 없어서, 같은 글꼴·색으로 자리만 잡아 둠.
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  return { title: projects.find((p) => p.slug === slug)?.title ?? 'Work' }
}

const facts = [
  { label: 'Role', value: '역할' },
  { label: 'Period', value: '기간' },
  { label: 'Team', value: '함께한 사람' },
]
const chapters = ['Problem', 'Process', 'Solution', 'Learned']

export default async function WorkDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const index = projects.findIndex((p) => p.slug === slug)
  if (index < 0) notFound()
  const project = projects[index]
  const next = projects[(index + 1) % projects.length]

  return (
    <article className={`${inset} pt-[clamp(144px,12vw,200px)] pb-[clamp(96px,10vw,160px)]`} aria-labelledby="work-title">
      <Link href="/works" className="inline-flex min-h-11 items-center text-slate-copy hover:underline">← Works</Link>
      <h1 id="work-title" className="mt-6 text-[clamp(48px,5.556vw,80px)] leading-[.95] tracking-[-.03em] text-slate-copy" lang="en">{project.title}</h1>
      <p className="mt-4 max-w-[640px] text-[clamp(15px,1.25vw,18px)] leading-[1.6] text-slate-copy">{project.detail}</p>

      <dl className="mt-[clamp(40px,5vw,72px)] grid gap-6 border-t border-[#dfdfe1] pt-6 sm:grid-cols-3">
        {facts.map((f) => (
          <div key={f.label}>
            <dt className="text-sm text-slate-copy" lang="en">{f.label}</dt>
            <dd className="mt-1">{f.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-[clamp(40px,5vw,72px)] aspect-[16/9] bg-[#ececec]" aria-hidden="true" />

      {chapters.map((c) => (
        <section key={c} className="mt-[clamp(72px,8vw,128px)] sm:grid sm:grid-cols-[29.57%_1fr] sm:gap-[3.333vw]" aria-labelledby={`ch-${c}`}>
          <h2 id={`ch-${c}`} className={sectionTitle} lang="en">{c}</h2>
          <div className="mt-6 sm:mt-0">
            <p className="max-w-[640px] leading-[1.7] text-slate-copy">내용을 넣을 자리예요. 한 문단은 세 문장 안으로 짧게 써요.</p>
            <div className="mt-8 aspect-[16/10] bg-[#ececec]" aria-hidden="true" />
          </div>
        </section>
      ))}

      <Link href={`/works/${next.slug}`} className="mt-[clamp(96px,10vw,160px)] flex items-center justify-between border-t border-[#dfdfe1] pt-8 hover:underline">
        <span className="text-slate-copy" lang="en">Next project</span>
        <span className={cardTitle} lang="en">{next.title} →</span>
      </Link>
    </article>
  )
}
