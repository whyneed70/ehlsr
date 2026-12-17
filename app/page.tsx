import Link from 'next/link'
import { LensImage } from '@/components/lens'
import { Asset } from '@/components/Asset'
import { Projects } from '@/components/Projects'
import { assetPathPrefix, cardTitle, inset, sectionPadding, sectionTitle } from '@/lib/content'
import { BlurText } from '@/components/BlurText'
import { Reveal } from '@/components/Reveal'

function Hero() {
  return (
    <section id="home" className="relative isolate min-h-[790px] overflow-hidden bg-white sm:min-h-[max(650px,100svh)]" aria-labelledby="home-title">
      {/* 순서: 제목 0.2초 → 소개글 → 파도 → 캐릭터 → 한글 소개 (delay 숫자로 조절) */}
      <Reveal kind="fade" delay={0.5} style={{ transformOrigin: 'center bottom' }} className="absolute inset-x-0 top-[15%] h-[86%] w-full sm:top-[7.324%] sm:h-[93.76%]">
        <LensImage src={`${assetPathPrefix}/wave.webp`} fit="cover" className="absolute inset-0 h-full w-full object-cover" />
      </Reveal>
      <Reveal kind="image" delay={0.9} className="absolute left-1/2 top-[32%] aspect-[1200/1089] w-[min(80vw,390px)] -translate-x-1/2 sm:left-[32.222%] sm:top-[35.84%] sm:w-[30.443%] sm:translate-x-0">
        <LensImage src={`${assetPathPrefix}/character.webp`} ratio={1200 / 1089} className="absolute inset-0 h-full w-full" alt="파도 위에서 스케이트보드를 타는 웃는 달 캐릭터" />
      </Reveal>
      {/* 사진 위쪽 가장자리를 가리는 흰 박스 (그라데이션 바로 위까지) */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[calc(15%+2px)] bg-white sm:h-[calc(7.324%+2px)]" aria-hidden="true" />
      <Asset file="2c421af5c33a7323.png" className="pointer-events-none absolute inset-x-0 top-[15%] h-[18%] w-full sm:top-[7.324%] sm:h-[12.695%]" fallback={<span className="block h-full bg-gradient-to-b from-white to-transparent" />} />
      <Asset file="cec6b690947d5287.png" className="pointer-events-none absolute inset-x-0 bottom-[-1.172%] h-[31%] w-full rotate-180 sm:h-[30.176%]" fallback={<span className="block h-full bg-gradient-to-b from-white to-transparent" />} />
      <div className="absolute top-[133px] left-[var(--gutter)] text-slate-copy sm:top-[13.672%]">
        <BlurText as="h1" id="home-title" className="text-[clamp(56px,6.667vw,96px)] leading-[.95] tracking-[-.03em]" lang="en" lines={['Finding', 'Flow']} delay={0.2} />
        <Reveal delay={0.45}><p className="mt-[clamp(10px,.8vw,12px)] max-w-[min(62vw,316px)] text-[clamp(15px,1.25vw,18px)] leading-[1.4] tracking-[-.01em] sm:max-w-[min(29vw,316px)]" lang="en">&quot;Finding Flow&quot; holds two meanings: the joy of deep focus, and the search for a clear path. Together, they describe my journey as a designer<span className="tracking-[-.48px]">.</span></p></Reveal>
      </div>
      <Reveal delay={0.35} className="absolute top-[137px] right-[var(--gutter)] sm:top-[13.672%]">
        <p className="text-right text-[clamp(17px,3.334vw,48px)] leading-[1.1] tracking-[-.03em] text-slate-copy" lang="en">Product Designer<br />Seyoung O</p>
      </Reveal>
      <Reveal delay={1.2} className="absolute right-[var(--gutter)] bottom-[92px] left-[var(--gutter)] sm:bottom-[4.68%] sm:left-auto sm:max-w-[51%]">
      <p className="font-semibold-face text-[clamp(15px,1.25vw,18px)] leading-[1.6] font-semibold tracking-[-.01em] text-[#3c4350]">
        안녕하세요!<br />
        사용자가 헷갈릴 지점을 먼저 찾고,<br />
        왜 문제인지 끝까지 파고들어<br />
        복잡한 흐름을 단순하게 정리하는 프로덕트 디자이너 오세영입니다.
      </p>
      </Reveal>
    </section>
  )
}

function WorksPreview() {
  return (
    <section aria-labelledby="works-title" className={`${inset} ${sectionPadding} flex min-h-svh flex-col`}>
      <BlurText as="h2" id="works-title" className={sectionTitle} lang="en">Works</BlurText>
      <div className="mt-[clamp(44px,5vw,80px)]"><Projects /></div>
      <div className="mt-auto flex flex-col items-center gap-3 pt-[clamp(64px,8vw,128px)]">
        <Link href="/works" className={`${cardTitle} flex min-h-11 items-center gap-[11px] whitespace-nowrap rounded-full bg-ink px-8 py-4 leading-[1.18] text-white hover:bg-[#343a47] sm:px-12`} lang="en">
          View All Works <Asset file="81fca7ffdf797994.svg" fallback="→" />
        </Link>
      </div>
    </section>
  )
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <WorksPreview />
    </>
  )
}
