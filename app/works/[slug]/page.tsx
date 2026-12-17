import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { cardTitle, inset, projects, sectionTitle } from '@/lib/content'
import { BlurText } from '@/components/BlurText'

// 작업 상세 페이지. 내용은 lib/content.ts의 projects에서 가져와요.
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  return { title: projects.find((p) => p.slug === slug)?.title ?? 'Work' }
}

function Picture({ src, ratio }: { src?: string; ratio: string }) {
  if (src) return <img src={src} alt="" className={`${ratio} w-full object-cover`} />
  return <div className={`${ratio} bg-[#ececec]`} aria-hidden="true" />
}

export default async function WorkDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const index = projects.findIndex((p) => p.slug === slug)
  if (index < 0) notFound()
  const project = projects[index]
  const next = projects[(index + 1) % projects.length]
  const facts = [
    { label: 'Role', value: project.role },
    { label: 'Period', value: project.period },
    { label: 'Team', value: project.team },
  ]

  return (
    <article className={`${inset} pt-[clamp(144px,12vw,200px)] pb-[clamp(96px,10vw,160px)]`} aria-labelledby="work-title">
      <Link href="/works" className="inline-flex min-h-11 items-center text-slate-copy hover:underline">← Works</Link>
      <BlurText as="h1" id="work-title" className="mt-6 text-[clamp(48px,5.556vw,80px)] leading-[.95] tracking-[-.03em] text-slate-copy" lang="en">{project.title}</BlurText>
      <p className="mt-4 max-w-[640px] text-[clamp(15px,1.25vw,18px)] leading-[1.6] text-slate-copy">{project.detail}</p>

      <dl className="mt-[clamp(40px,5vw,72px)] grid gap-6 border-t border-[#dfdfe1] pt-6 sm:grid-cols-3">
        {facts.map((f) => (
          <div key={f.label}>
            <dt className="text-sm text-slate-copy" lang="en">{f.label}</dt>
            <dd className="mt-1 whitespace-pre-line">{f.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-[clamp(40px,5vw,72px)]"><Picture src={project.cover} ratio="aspect-[16/9]" /></div>

      {project.sections.map((s, i) => (
        <section key={s.title + i} className="mt-[clamp(72px,8vw,128px)] sm:grid sm:grid-cols-[29.57%_1fr] sm:gap-[3.333vw]" aria-labelledby={`ch-${i}`}>
          <BlurText as="h2" id={`ch-${i}`} className={sectionTitle}>{s.title}</BlurText>
          <div className="mt-6 sm:mt-0">
            {s.text.map((t, j) => (
              <p key={j} className="mb-4 max-w-[640px] leading-[1.7] text-slate-copy last:mb-0">{t}</p>
            ))}
            {s.image !== undefined && <div className="mt-8"><Picture src={s.image} ratio="aspect-[16/10]" /></div>}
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
