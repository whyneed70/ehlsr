import Link from 'next/link'
import { cardTitle, projects } from '@/lib/content'
import { Reveal } from '@/components/Reveal'

export function Projects() {
  return (
    <ul className="grid gap-y-16 sm:grid-cols-3 sm:gap-x-[3.333vw]">
      {projects.map((p, i) => (
        <li key={p.slug} className="min-w-0">
          <Link href={`/works/${p.slug}`} className="group block rounded-sm">
            {/* 사진: 카드마다 0.12초씩 늦게 올라옴 */}
            <Reveal kind="image" delay={i * 0.12}>
              {p.cover ? (
                <img src={p.cover} alt="" className="aspect-[405.333/511] w-full object-cover" />
              ) : (
                <div className="aspect-[405.333/511] bg-[#ececec]" aria-hidden="true" />
              )}
            </Reveal>
            <Reveal delay={i * 0.12 + 0.25}>
              <h3 className={`${cardTitle} mt-3.5 leading-[.95] group-hover:underline`} lang="en">{p.title}</h3>
              <p className="mt-2 leading-normal text-slate-copy"><span lang="en">{p.summary}</span><br />{p.detail}</p>
            </Reveal>
          </Link>
        </li>
      ))}
    </ul>
  )
}
