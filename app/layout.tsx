import type { Metadata } from 'next'
import './globals.css'
import { Header } from '@/components/Header'
import { Contact } from '@/components/Contact'
import { Cookies } from '@/components/Cookies'

export const metadata: Metadata = {
  title: { default: 'SY Portfolio', template: '%s · SY Portfolio' },
  description: '사용자가 헷갈릴 지점을 먼저 찾고, 복잡한 흐름을 단순하게 정리하는 프로덕트 디자이너 오세영의 포트폴리오',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      {/* 분석 도구(GA4/Clarity) 코드는 아직 넣지 않았어요. 연결할 때 이 자리(head)에 넣습니다. */}
      <body id="top">
        <Header />
        <main tabIndex={-1} className="min-h-svh focus:outline-none">
          {children}
        </main>
        <Contact />
        <Cookies />
      </body>
    </html>
  )
}
