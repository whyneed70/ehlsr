# 배포하는 방법 (GitHub + Vercel)

## 1. GitHub에 올리기
1. github.com 로그인 → 오른쪽 위 + → New repository
2. 이름: 예) sy-portfolio, Private 선택 가능 → Create repository
3. 다음 화면에서 "uploading an existing file" 링크 클릭
4. 압축을 푼 sy-portfolio 폴더 **안의 파일과 폴더 전부**를 끌어다 놓기
   (폴더째가 아니라 안의 내용물. app, components, public, package.json 등이 맨 위에 보여야 해요)
5. 아래 Commit changes 클릭

## 2. Vercel로 배포
1. vercel.com → Continue with GitHub로 가입/로그인
2. Add New… → Project → 방금 만든 sy-portfolio 옆 Import
3. Framework가 Next.js로 잡힌 걸 확인 → 설정은 그대로 → Deploy
4. 1~2분 뒤 sy-portfolio-xxxx.vercel.app 주소가 생겨요

## 3. 고칠 때
GitHub에서 파일을 고치거나 다시 올리면 Vercel이 알아서 새로 배포해요.

## 4. 내 도메인 (선택)
Vercel 프로젝트 → Settings → Domains → 도메인 입력 후 안내대로 DNS 설정.
