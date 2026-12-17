'use client'
import { useEffect, useRef, useState } from 'react'
import { cardTitle, darkPill } from '@/lib/content'

function CookieDialog({ onClose, onCookieChoice }: { onClose: () => void; onCookieChoice: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    ref.current?.showModal()
  }, [])
  return (
    <dialog ref={ref} onClose={onClose} aria-labelledby="dialog-title" className="m-auto max-h-[85dvh] w-[calc(100%-32px)] max-w-md overflow-auto rounded-3xl bg-white p-5 text-ink backdrop:bg-black/40 sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <h2 id="dialog-title" className={`${cardTitle} text-ink`}>쿠키 안내</h2>
        <button type="button" autoFocus onClick={() => ref.current?.close()} className="min-h-11 rounded-full border border-[#e3e3e4] px-4 hover:bg-[#ececec]">닫기</button>
      </div>
      <p className="my-5 leading-relaxed text-slate-copy">이 포트폴리오는 분석 도구를 사용하지 않습니다. 선택은 이 페이지를 열어 둔 동안에만 적용됩니다.</p>
      <div className="flex flex-wrap justify-end gap-2">
        <button type="button" onClick={onCookieChoice} className="min-h-11 rounded-full border border-[#e3e3e4] px-4 hover:bg-[#ececec]">거절</button>
        <button type="button" onClick={onCookieChoice} className={`${darkPill} min-h-11 px-4`}>동의</button>
      </div>
    </dialog>
  )
}

export function Cookies() {
  const [dialogOpen, setDialogOpen] = useState(false)
  const [show, setShow] = useState(true)
  const dismiss = () => {
    setShow(false)
    setDialogOpen(false)
    requestAnimationFrame(() => document.querySelector<HTMLElement>('main')?.focus({ preventScroll: true }))
  }
  return (
    <>
      {show && (
        <aside aria-label="쿠키 안내" className="fixed bottom-[clamp(12px,1.389vw,20px)] left-[var(--gutter)] z-30 flex min-h-11 max-w-[calc(100%-var(--gutter)*2)] items-center gap-[clamp(6px,1.528vw,22px)] rounded-[24px] bg-white pr-1.5 pl-3 text-[14px] leading-tight tracking-[-.03em] text-black sm:rounded-full sm:pl-5 sm:text-[16px]" lang="en">
          <p>Can I use analytics cookies?</p>
          <button type="button" onClick={() => setDialogOpen(true)} aria-haspopup="dialog" className="min-h-11 min-w-11 rounded-full text-[#626873] underline">More</button>
          <button type="button" onClick={dismiss} className="relative min-h-11 rounded-full px-[17px] font-regular-face text-[14px] font-normal text-white before:absolute before:inset-x-0 before:inset-y-[5.5px] before:rounded-full before:bg-ink hover:before:bg-[#343a47]"><span className="relative">Accept</span></button>
        </aside>
      )}
      {dialogOpen && <CookieDialog onClose={() => setDialogOpen(false)} onCookieChoice={dismiss} />}
    </>
  )
}
