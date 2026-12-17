// 사이트 문구와 공통 스타일. 내용 수정은 대부분 이 파일에서.
export const assetPathPrefix = '/assets'

export const inset = 'mx-[var(--gutter)]'
export const sectionPadding = 'py-[clamp(144px,15vw,256px)]'
export const sectionTitle = 'text-[clamp(36px,3.334vw,48px)] leading-[.95] tracking-[-.03em] text-slate-copy'
export const cardTitle = 'text-[clamp(24px,2.223vw,32px)] tracking-[-.03em]'
export const darkPill = 'rounded-full bg-ink text-white hover:bg-[#343a47]'

export const menu = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/works', label: 'Works' },
] as const

// ───────── 작업 목록 ─────────
// 프로젝트 하나 = { ... } 한 덩어리. 순서대로 홈·Works에 카드로 나오고, slug가 상세 페이지 주소가 됨 (/works/skibee)
// 이미지는 public/assets/works/ 폴더에 넣고 '/assets/works/파일이름.jpg'처럼 적어요. 비워 두면('') 회색 상자로 보여요.
// text는 문단 목록이에요. 문단 하나에 세 문장 안으로.
export type Section = { title: string; text: string[]; image?: string }
export type Project = {
  slug: string
  title: string
  summary: string // 카드 첫 줄 (영문)
  detail: string // 카드 둘째 줄, 상세 페이지 제목 아래 한 줄
  cover: string // 카드·상세 맨 위 이미지
  role: string
  period: string
  team: string
  sections: Section[]
}

export const projects: Project[] = [
  {
    slug: 'project-1',
    title: 'Project 1',
    summary: 'About this project.',
    detail: '이 프로젝트는 어디서 어떻게 누구랑 언제 한 프로젝트로',
    cover: '',
    role: '역할',
    period: '기간',
    team: '함께한 사람',
    sections: [
      { title: 'Problem', text: ['내용을 넣을 자리예요.'], image: '' },
      { title: 'Process', text: ['내용을 넣을 자리예요.'], image: '' },
      { title: 'Solution', text: ['내용을 넣을 자리예요.'], image: '' },
      { title: 'Learned', text: ['내용을 넣을 자리예요.'] },
    ],
  },
  {
    slug: 'project-2',
    title: 'Project 2',
    summary: 'About this project.',
    detail: '이 프로젝트는 어디서 어떻게 누구랑 언제 한 프로젝트로',
    cover: '',
    role: '역할',
    period: '기간',
    team: '함께한 사람',
    sections: [
      { title: 'Problem', text: ['내용을 넣을 자리예요.'], image: '' },
      { title: 'Process', text: ['내용을 넣을 자리예요.'], image: '' },
      { title: 'Solution', text: ['내용을 넣을 자리예요.'], image: '' },
      { title: 'Learned', text: ['내용을 넣을 자리예요.'] },
    ],
  },
  {
    slug: 'project-3',
    title: 'Project 3',
    summary: 'About this project.',
    detail: '이 프로젝트는 어디서 어떻게 누구랑 언제 한 프로젝트로',
    cover: '',
    role: '역할',
    period: '기간',
    team: '함께한 사람',
    sections: [
      { title: 'Problem', text: ['내용을 넣을 자리예요.'], image: '' },
      { title: 'Process', text: ['내용을 넣을 자리예요.'], image: '' },
      { title: 'Solution', text: ['내용을 넣을 자리예요.'], image: '' },
      { title: 'Learned', text: ['내용을 넣을 자리예요.'] },
    ],
  },
]

export const history = [
  { title: 'Graduated University', dates: '- 2024', detail: '충남대 디자인창의학과 시각제품디자인전공' },
  { title: 'SIA Intern', dates: '2023.01 - 2023.02', detail: '분석 툴 OVISION 사용성 리뷰·리디자인 과제, 데이터 플랫폼팀 화면' },
  { title: 'Sports App\nUXUI Designer', dates: '2025.04 - 2026.04', detail: '1인 디자이너 (PM, 프런트, 백엔드 각 1명과 협업)\n앱 전 영역 디자인: 온보딩, 대회, 커머스, 모임, 운동, 랭킹, 어드민' },
]
