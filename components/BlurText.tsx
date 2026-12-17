'use client'
// 제목이 화면에 들어오면 단어마다 흐릿한 상태에서 차례로 또렷해지는 효과 (toss.im/company 참고)
// 사용법: <BlurText as="h2" className="...">Works</BlurText>
//        여러 줄은 lines로: <BlurText as="h1" lines={['Finding', 'Flow']} />
import { createElement, useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'

const BLUR = 12 // 처음 흐림 정도(px)
const DURATION = 0.9 // 한 단어가 또렷해지는 시간(초)
const STAGGER = 0.08 // 다음 단어가 시작하기까지 간격(초)
const EASE = 'cubic-bezier(0.16, 1, 0.3, 1)'

type Props = {
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
  className?: string
  id?: string
  lang?: string
  children?: string
  lines?: string[]
  delay?: number // 시작 전 기다리는 시간(초)
}

export function BlurText({ as = 'h2', className, id, lang, children, lines, delay = 0 }: Props) {
  const ref = useRef<HTMLElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(true)
      return
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { threshold: 0.4 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const rows = lines ?? [children ?? '']
  let n = 0
  const word = (w: string, key: string) => {
    const i = n++
    const style: CSSProperties = {
      display: 'inline-block',
      whiteSpace: 'pre',
      filter: shown ? 'blur(0)' : `blur(${BLUR}px)`,
      opacity: shown ? 1 : 0,
      transition: `filter ${DURATION}s ${EASE}, opacity ${DURATION}s ${EASE}`,
      transitionDelay: `${delay + i * STAGGER}s`,
      willChange: 'filter, opacity',
    }
    return (
      <span key={key} style={style}>
        {w}
      </span>
    )
  }

  const content = rows.map((row, r) => {
    const words = row.split(' ')
    return (
      <span key={r} style={{ display: lines ? 'block' : 'inline' }}>
        {words.map((w, j) => word(j < words.length - 1 ? `${w} ` : w, `${r}-${j}`))}
      </span>
    )
  })

  return createElement(as, { ref, className, id, lang, 'aria-label': rows.join(' ') }, <span aria-hidden="true">{content}</span>)
}
