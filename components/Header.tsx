'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { AppButton, Roll, useHover, useNavReveal } from './motion'
import { Asset } from './Asset'
import { inset, menu } from '@/lib/content'

function NavLink({ href, label, current }: { href: string; label: string; current: boolean }) {
  const [ref, over] = useHover<HTMLAnchorElement>()
  return (
    <Link ref={ref} href={href} aria-current={current ? 'page' : undefined} className={`roll-host inline-flex min-h-11 min-w-11 items-center justify-center rounded-full ${over ? 'is-over' : ''}`}>
      <Roll>{label}</Roll>
    </Link>
  )
}

export function Header() {
  const pathname = usePathname()
  const nav = useRef<HTMLElement>(null)
  const shown = useNavReveal(nav)
  const [logoRef, logoOver] = useHover<HTMLAnchorElement>()
  const [atContact, setAtContact] = useState(false)

  // 연락처 영역이 화면 가운데쯤 오면 Contact 버튼을 '현재 위치'로 표시
  useEffect(() => {
    const el = document.getElementById('contact')
    if (!el) return
    const io = new IntersectionObserver(([e]) => setAtContact(e.isIntersecting), { rootMargin: '-29% 0px -70% 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [pathname])

  const isCurrent = (href: string) => !atContact && (href === '/' ? pathname === '/' : pathname.startsWith(href))
  const dark = pathname === '/' || pathname.startsWith('/works')

  return (
    <header ref={nav} className={`app-nav fixed inset-x-0 top-[clamp(12px,1.389vw,20px)] z-20 ${inset} ${shown ? 'is-active' : ''}`}>
      <nav aria-label="주 메뉴" className="grid grid-cols-[1fr_auto] items-center rounded-[24px] border border-[#e3e3e4] bg-white/66 px-2 py-1.5 leading-none tracking-[-.03em] text-black backdrop-blur-[10px] sm:min-h-[57px] sm:grid-cols-[1fr_auto_1fr] sm:rounded-full sm:pl-6">
        <Link ref={logoRef} href="/" className={`roll-host col-start-1 row-start-1 inline-flex min-h-11 w-fit items-center gap-1.5 rounded-full px-2 font-bold-face font-bold sm:px-0 ${logoOver ? 'is-over' : ''}`}>
          <Asset key={dark ? 'primary' : 'secondary'} file={dark ? 'fb122e81c1738cc1.svg' : 'ca8b4cea86c83aa2.svg'} fallback="◆" />
          <Roll>SY Portfolio</Roll>
        </Link>
        <div className="col-span-2 col-start-1 row-start-2 flex justify-center gap-5 sm:col-span-1 sm:col-start-2 sm:row-start-1 sm:gap-[clamp(20px,3.334vw,48px)]">
          {menu.map((m) => (
            <NavLink key={m.href} href={m.href} label={m.label} current={isCurrent(m.href)} />
          ))}
        </div>
        <div className="col-start-2 row-start-1 justify-self-end sm:col-start-3">
          <AppButton href="#contact" current={atContact} arrow={<Asset file="fbecbb4b61b5fac2.svg" className="block shrink-0" fallback="→" />}>
            Contact
          </AppButton>
        </div>
      </nav>
    </header>
  )
}
