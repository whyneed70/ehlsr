'use client'
// 연락처 맨 아래 큰 글자: 평소엔 흐릿하고, 마우스를 올리면 커서 주변 글자가 또렷하고 밝아짐 (toss.im 푸터 참고)
import { useEffect, useRef } from 'react'

const RADIUS = 280 // 밝아지는 동그라미 크기(px)
const GLOW_OPACITY = 0.5 // 밝아진 글자의 진하기 (0~1)

export function GlowText({ text, className = '' }: { text: string; className?: string }) {
  const box = useRef<HTMLDivElement>(null)
  const glow = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const el = box.current
    const g = glow.current
    const area = el?.closest('footer')
    if (!el || !g || !area) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    let raf = 0
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect()
        g.style.setProperty('--x', `${e.clientX - r.left}px`)
        g.style.setProperty('--y', `${e.clientY - r.top}px`)
        g.style.opacity = '1'
      })
    }
    const leave = () => {
      cancelAnimationFrame(raf)
      g.style.opacity = '0'
    }
    area.addEventListener('pointermove', move)
    area.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(raf)
      area.removeEventListener('pointermove', move)
      area.removeEventListener('pointerleave', leave)
    }
  }, [])

  const mask = `radial-gradient(circle ${RADIUS}px at var(--x, -999px) var(--y, -999px), #000 0%, rgba(0,0,0,.5) 45%, transparent 100%)`

  return (
    <div ref={box} aria-hidden="true" className="relative" lang="en">
      {/* 평소에 보이는 흐린 글자 */}
      <p className={`${className} opacity-[.16] blur-[7.85px]`}>{text}</p>
      {/* 커서 주변만 보이는 또렷한 글자 (처음엔 안 보임). pb는 g 꼬리가 잘리지 않게 아래 여유 */}
      <p
        ref={glow}
        className={`${className} absolute inset-x-0 top-0 pb-[.3em]`}
        style={{
          opacity: 0,
          color: `rgba(255,255,255,${GLOW_OPACITY})`,
          WebkitMaskImage: mask,
          maskImage: mask,
          transition: 'opacity .5s cubic-bezier(.16,1,.3,1)',
        }}
      >
        {text}
      </p>
    </div>
  )
}
