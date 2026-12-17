'use client'
// 화면에 들어오면 스르륵 나타나는 효과 (toss.im/company 참고)
// 글자: <Reveal delay={0.4}>...</Reveal>  흐림 + 살짝 위로 올라오며 또렷해짐
// 사진: <Reveal kind="image">...</Reveal>  아래에서 올라오며 살짝 커졌다가 제자리로
import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'

const EASE = 'cubic-bezier(0.16, 1, 0.3, 1)'

// 숫자를 바꾸면 느낌이 달라져요
const KINDS = {
  text: { blur: 8, y: 16, scale: 1, duration: 1.0 },
  image: { blur: 0, y: 60, scale: 0.94, duration: 1.3 },
  fade: { blur: 0, y: 0, scale: 1.04, duration: 1.8 },
}

type Props = {
  children: ReactNode
  className?: string
  style?: CSSProperties
  kind?: keyof typeof KINDS
  delay?: number // 시작 전 기다리는 시간(초)
  lang?: string
}

export function Reveal({ children, className, style, kind = 'text', delay = 0, lang }: Props) {
  const ref = useRef<HTMLDivElement>(null)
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
      { threshold: 0.15 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const k = KINDS[kind]
  const hidden: CSSProperties = {
    opacity: 0,
    transform: `translateY(${k.y}px) scale(${k.scale})`,
    filter: k.blur ? `blur(${k.blur}px)` : undefined,
  }
  const visible: CSSProperties = { opacity: 1, transform: 'none', filter: k.blur ? 'blur(0)' : undefined }
  const props = ['opacity', 'transform', ...(k.blur ? ['filter'] : [])]

  return (
    <div
      ref={ref}
      lang={lang}
      className={className}
      style={{
        ...style,
        ...(shown ? visible : hidden),
        transition: props.map((p) => `${p} ${k.duration}s ${EASE}`).join(', '),
        transitionDelay: `${delay}s`,
        willChange: shown ? undefined : props.join(', '),
      }}
    >
      {children}
    </div>
  )
}
