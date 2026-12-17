'use client'

// premotio.com 인터랙션을 옮긴 모듈.
// 숫자는 premotio 번들(AppLink, AppButton, AppNav)에 있던 값을 그대로 씀.
import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode, RefObject } from 'react'

/* ───────── easing (GSAP과 같은 식) ───────── */
type Ease = (t: number) => number
export const ease = {
  power1Out: (t: number) => 1 - (1 - t) ** 2,
  power2In: (t: number) => t ** 3,
  power3Out: (t: number) => 1 - (1 - t) ** 4,
  backOut: (s: number) => (t: number) => 1 + (s + 1) * (t - 1) ** 3 + s * (t - 1) ** 2,
  elasticOut: (amp: number, period: number) => {
    const p2 = (2 * Math.PI) / period
    const p3 = (period / (2 * Math.PI)) * (Math.asin(1 / amp) || 0)
    return (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : amp * 2 ** (-10 * t) * Math.sin((t - p3) * p2) + 1)
  },
}

// CSS linear()로 GSAP easing을 정확히 옮김 (지원 안 하는 브라우저는 CSS의 cubic-bezier 근사값을 씀)
function toLinear(fn: Ease, steps = 40) {
  const pts: string[] = []
  for (let i = 0; i <= steps; i++) pts.push(fn(i / steps).toFixed(4))
  return `linear(${pts.join(',')})`
}
if (typeof window !== 'undefined' && CSS.supports?.('transition-timing-function', 'linear(0, 1)')) {
  const root = document.documentElement.style
  root.setProperty('--ease-back', toLinear(ease.backOut(1.7)))
  root.setProperty('--ease-p3', toLinear(ease.power3Out))
}

/* ───────── 아주 작은 tween 엔진 (GSAP의 overwrite:'auto'처럼 같은 값은 덮어씀) ───────── */
type Tween = { obj: Record<string, number>; key: string; from: number; to: number; start: number; dur: number; ease: Ease; onUpdate?: () => void; onDone?: () => void }
const tweens = new Map<string, Tween>()
let rafId = 0
const ids = new WeakMap<object, number>()
let nextId = 1
const idOf = (o: object) => ids.get(o) ?? (ids.set(o, nextId++), nextId - 1)

function frame(now: number) {
  for (const [k, tw] of tweens) {
    if (now < tw.start) continue
    const t = Math.min(1, (now - tw.start) / (tw.dur * 1000))
    tw.obj[tw.key] = tw.from + (tw.to - tw.from) * tw.ease(t)
    tw.onUpdate?.()
    if (t >= 1) {
      tweens.delete(k)
      tw.onDone?.()
    }
  }
  rafId = tweens.size ? requestAnimationFrame(frame) : 0
}

export function tween(obj: Record<string, number>, key: string, to: number, dur: number, fn: Ease, opts: { from?: number; onUpdate?: () => void; onDone?: () => void } = {}) {
  if (opts.from !== undefined) obj[key] = opts.from
  tweens.set(`${idOf(obj)}:${key}`, { obj, key, from: obj[key], to, start: performance.now(), dur, ease: fn, onUpdate: opts.onUpdate, onDone: opts.onDone })
  opts.onUpdate?.()
  if (!rafId) rafId = requestAnimationFrame(frame)
}
export function killTweens(obj: object) {
  const prefix = `${idOf(obj)}:`
  for (const k of tweens.keys()) if (k.startsWith(prefix)) tweens.delete(k)
}

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* ───────── 1. 상단 메뉴 숨김/등장 ─────────
   premotio AppNav: 8px 이상 내리면 숨고 8px 이상 올리면 나타남.
   맨 위 20px 안이거나, 마우스가 메뉴 근처(메뉴 아래 끝 + 메뉴 높이)에 있으면 항상 보임. */
export function useNavReveal(nav: RefObject<HTMLElement | null>) {
  const [active, setActive] = useState(true)
  useEffect(() => {
    const TOP = 20
    const TURN = 8
    let state = { shown: true, turn: window.scrollY }
    let mouseY = Infinity
    let isMouse = false
    const maxScroll = () => document.documentElement.scrollHeight - document.documentElement.clientHeight
    const update = () => {
      const y = Math.min(Math.max(window.scrollY, 0), maxScroll())
      const continues = state.shown ? y < state.turn : y > state.turn
      if (continues) state = { shown: state.shown, turn: y }
      else if (Math.abs(y - state.turn) >= TURN) state = { shown: !state.shown, turn: y }
      const r = nav.current?.getBoundingClientRect()
      const near = isMouse && r ? mouseY < r.bottom + r.height : false
      setActive(y < TOP || state.shown || near || reduced())
    }
    const onMove = (e: PointerEvent) => {
      isMouse = e.pointerType === 'mouse'
      mouseY = e.clientY
      update()
    }
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('pointermove', onMove)
    }
  }, [nav])
  return active
}

/* ───────── 2. roll 링크 ─────────
   마우스를 올리면 roll-host에 is-over가 붙고, CSS가 글자마다 0.025초씩 늦게 움직임 */
export function useHover<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [over, setOver] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const on = (e: PointerEvent) => e.pointerType === 'mouse' && setOver(true)
    const off = () => setOver(false)
    el.addEventListener('pointerenter', on)
    el.addEventListener('pointerleave', off)
    return () => {
      el.removeEventListener('pointerenter', on)
      el.removeEventListener('pointerleave', off)
    }
  }, [])
  return [ref, over] as const
}

export function Roll({ children }: { children: string }) {
  const chars = [...children]
  const line = (cls: string) => (
    <span className={`roll__line ${cls}`}>
      {chars.map((c, i) => (
        <span key={i} className="roll__ch" style={{ '--i': i } as CSSProperties}>
          {c}
        </span>
      ))}
    </span>
  )
  return (
    <span className="roll">
      <span className="roll__text">{children}</span>
      <span className="roll__lines" aria-hidden="true">
        {line('roll__now')}
        {line('roll__next')}
      </span>
    </span>
  )
}

/* ───────── 3. 검정 CTA 버튼 (premotio AppButton) ─────────
   pull 10, hold .18s power2.in, fly .14s power1.out,
   spring .75s elastic.out(1, .32), slide .32s power3.out */
const BTN = { pull: 10, hold: 0.18, fly: 0.14, spring: { dur: 0.75, ease: ease.elasticOut(1, 0.32) }, slide: { dur: 0.32, ease: ease.power3Out } }

export function AppButton({ href, current, children, arrow }: { href: string; current?: boolean; children: string; arrow: ReactNode }) {
  const root = useRef<HTMLAnchorElement>(null)
  const content = useRef<HTMLSpanElement>(null)
  const label = useRef<HTMLSpanElement>(null)
  const aStart = useRef<HTMLSpanElement>(null)
  const aEnd = useRef<HTMLSpanElement>(null)
  const [shaded, setShaded] = useState(false)

  useEffect(() => {
    const el = root.current!
    const pull = { start: 0, end: 0 }
    const st = new Map<HTMLElement, Record<string, number>>()
    const S = (e: HTMLElement) => st.get(e) ?? (st.set(e, { x: 0, opacity: 1 }), st.get(e)!)
    const paint = (e: HTMLElement) => () => {
      const s = S(e)
      e.style.transform = `translateX(${s.x.toFixed(2)}px)`
      e.style.opacity = String(s.opacity)
    }
    const paintPull = () => {
      el.style.setProperty('--pull-start', pull.start.toFixed(2))
      el.style.setProperty('--pull-end', pull.end.toFixed(2))
    }
    const lab = label.current!, as = aStart.current!, ae = aEnd.current!, ct = content.current!
    S(as).opacity = 0
    paint(as)()
    let mode: 'rest' | 'over' = 'rest'
    let holdTimer = 0
    const slot = () => ae.offsetWidth + parseFloat(getComputedStyle(ct).columnGap || '0')
    const springBack = (side: 'start' | 'end') => tween(pull, side, 0, BTN.spring.dur, BTN.spring.ease, { onUpdate: paintPull })
    const tw = (e: HTMLElement, key: string, to: number, dur: number, fn: Ease, opts: Parameters<typeof tween>[5] = {}) =>
      tween(S(e), key, to, dur, fn, { ...opts, onUpdate: paint(e) })

    const go = (next: 'rest' | 'over') => {
      if (next === mode) return
      mode = next
      if (reduced()) {
        ;[lab, as, ae].forEach((e) => killTweens(S(e)))
        Object.assign(S(lab), { x: next === 'over' ? slot() : 0 })
        Object.assign(S(as), { x: 0, opacity: next === 'over' ? 1 : 0 })
        Object.assign(S(ae), { x: 0, opacity: next === 'over' ? 0 : 1 })
        ;[lab, as, ae].forEach((e) => paint(e)())
        return
      }
      const over = next === 'over'
      const side = over ? 'end' : 'start'
      const dir = over ? 1 : -1
      const leaving = over ? ae : as
      const coming = over ? as : ae
      const C = leaving.offsetWidth
      const w = slot()
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) / 16
      const T = (over ? el.offsetWidth - ct.offsetLeft - ct.offsetWidth : ct.offsetLeft) + BTN.pull * rem - C / 2
      clearTimeout(holdTimer)
      // 잡아당기기: 화살표가 끝으로 가면서 버튼 끝을 늘림
      tw(leaving, 'x', dir * T, BTN.hold, ease.power2In)
      tw(leaving, 'opacity', 1, 0.01, ease.power1Out)
      tween(pull, side, BTN.pull, BTN.hold, ease.power2In, { onUpdate: paintPull })
      holdTimer = window.setTimeout(() => {
        springBack(side)
        tw(leaving, 'x', dir * (T + C + w), BTN.fly, ease.power1Out)
        tw(leaving, 'opacity', 0, BTN.fly, ease.power1Out)
        tw(lab, 'x', over ? w : 0, BTN.slide.dur, BTN.slide.ease)
        tw(coming, 'x', 0, BTN.slide.dur, BTN.slide.ease, { from: -dir * w })
        tw(coming, 'opacity', 1, BTN.slide.dur, BTN.slide.ease, { from: 0 })
      }, BTN.hold * 1000)
    }
    const on = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      setShaded(true)
      go('over')
    }
    const off = () => {
      setShaded(false)
      go('rest')
    }
    el.addEventListener('pointerenter', on)
    el.addEventListener('pointerleave', off)
    return () => {
      clearTimeout(holdTimer)
      el.removeEventListener('pointerenter', on)
      el.removeEventListener('pointerleave', off)
    }
  }, [])

  return (
    <a ref={root} href={href} aria-current={current ? 'location' : undefined} className={`app-button min-h-11 text-white ${shaded ? 'is-shaded' : ''}`}>
      <span className="app-button__skin" />
      <span className="app-button__frame">
        <span ref={content} className="app-button__content">
          <span ref={aStart} className="app-button__arrow-start" aria-hidden="true">{arrow}</span>
          <span ref={label} className="app-button__label">{children}</span>
          <span ref={aEnd} className="app-button__arrow-end" aria-hidden="true">{arrow}</span>
        </span>
      </span>
    </a>
  )
}
