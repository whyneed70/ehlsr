import { LensImage } from './lens'
import { Asset } from './Asset'
import { assetPathPrefix, darkPill, sectionTitle } from '@/lib/content'
import { BlurText } from './BlurText'
import { Reveal } from './Reveal'
import { GlowText } from './GlowText'

// 연락처 배경: Make의 빛 번짐 4개를 같은 위치·흐림으로 한 장의 이미지로 구움 (커서 렌즈를 받기 위해)
function Atmosphere() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 isolate overflow-hidden opacity-80">
      <div className="absolute inset-0 bg-[#343835]" />
      {/* 배경 이미지: 화면에 들어오면 천천히 밝아지며 나타남 */}
      <Reveal kind="fade" delay={0.1} style={{ transformOrigin: 'center top' }} className="absolute inset-0">
        <LensImage src={`${assetPathPrefix}/contact-bg.webp`} ratio={1440 / 1620} className="absolute top-0 left-0 h-auto w-full max-w-none" />
      </Reveal>
      <div className="absolute inset-x-0 top-0 h-[min(38.15%,clamp(137px,21.458vw,309px))] bg-gradient-to-b from-white to-transparent" />
    </div>
  )
}

// 모든 페이지 맨 아래에 들어가는 연락처
export function Contact() {
  return (
    <footer id="contact" tabIndex={-1} className="relative isolate min-h-[max(680px,100svh)] overflow-hidden text-white" aria-labelledby="contact-title">
      <Atmosphere />
      <div className="absolute top-[38%] left-[var(--gutter)]">
        <BlurText as="h2" id="contact-title" className={`${sectionTitle} text-white`} lang="en">Contact</BlurText>
        <Reveal delay={0.4}>
        <address className="mt-[clamp(44px,5vw,76px)] font-semibold-face text-[18px] leading-[1.6] font-semibold tracking-[-.01em] not-italic">
          <p>010-0000-0000</p>
          <a className="relative inline-flex rounded-sm after:absolute after:-inset-y-2 after:inset-x-0 hover:underline" href="mailto:seyoungtiger@gmail.com">seyoungtiger@gmail.com</a>
        </address>
        </Reveal>
      </div>
      <Reveal kind="fade" delay={0.6} className="pointer-events-none absolute inset-x-0 top-[65.8%]">
      <GlowText text="Finding Flow" className="text-center font-semibold-face text-[15vw] leading-[.95] font-semibold tracking-normal whitespace-nowrap" />
      </Reveal>
      <a href="#top" aria-label="맨 위로 돌아가기" className={`${darkPill} absolute right-[var(--gutter)] bottom-24 grid size-12 place-items-center sm:bottom-5 sm:size-16`}>
        <Asset file="28d9d0a3de94d84d.svg" className="-rotate-90" fallback="→" />
      </a>
    </footer>
  )
}
