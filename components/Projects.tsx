import Link from 'next/link'
import { cardTitle, projects } from '@/lib/content'

export function Projects() {
  return (
    <ul className="grid gap-y-16 sm:grid-cols-3 sm:gap-x-[3.333vw]">
      {projects.map((p) => (
        <li key={p.slug} className="min-w-0">
          <Link href={`/works/${p.slug}`} className="group block rounded-sm">
            <div className="aspect-[405.333/511] bg-[#ececec]" aria-hidden="true" />
            <h3 className={`${cardTitle} mt-3.5 leading-[.95] group-hover:underline`} lang="en">{p.title}</h3>
            <p className="mt-2 leading-normal text-slate-copy"><span lang="en">{p.summary}</span><br />{p.detail}</p>
          </Link>
        </li>
      ))}
    </ul>
  )
}
