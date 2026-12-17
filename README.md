# SY Portfolio (Next.js)

Figma Make 디자인을 Next.js로 옮긴 포트폴리오 사이트예요.

## 페이지
- `/` 홈: 히어로 + 작업 미리보기
- `/about` 소개
- `/works` 작업 목록
- `/works/project-1` 작업 상세 (틀만 있음)
- 연락처는 모든 페이지 맨 아래에 있어요.

## 어디를 고치나요
- 글, 경력, 작업 목록: `lib/content.ts`
- 페이지 모양: `app/` 아래 각 `page.tsx`
- 이미지: `public/assets/`
- 상단 메뉴·버튼 인터랙션: `components/motion.tsx`
- 이미지 커서 효과: `components/lens.tsx`

## 내 컴퓨터에서 보기 (선택)
Node.js가 있으면:
```
npm install
npm run dev
```
그리고 브라우저에서 http://localhost:3000

## 배포
GitHub 저장소에 올리고 Vercel에서 그 저장소를 가져오면 끝이에요. 자세한 순서는 DEPLOY.md.
