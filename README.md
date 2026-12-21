# 나비케어 홈페이지 (반응형 · Pretendard)

원본: https://amused-care-39147110.figma.site 의 문구·색상·구성·링크를 그대로 옮기고,
서체를 Pretendard로 바꾸고 모바일(360~)·태블릿(768~)·데스크톱(1024~) 반응형으로 재구성했습니다.

## 실행
```bash
pnpm install
pnpm dev      # 개발 서버
pnpm build    # dist/ 에 배포용 정적 파일 생성 (상대 경로, 어디에 올려도 동작)
```

## 구조
- `src/App.tsx` 섹션 조립
- `src/components/` 섹션별 컴포넌트 (Header, Hero, Service, Process, Audience, AppReport,
  Philosophy, Manager, Reservation, AppDownload, Trust, Faq, Footer, ComingSoonModal)
- `src/components/ui.tsx` 예약/매니저 지원 폼 URL, 메뉴, 공통 배지·섹션 컴포넌트
- `src/index.css` 브랜드 컬러 토큰(@theme)과 Pretendard 설정
- 서체: `index.html` 에서 Pretendard Variable(동적 서브셋, jsDelivr CDN) 로드

## Figma Make에 다시 넣을 때
`src/` 폴더와 `index.css` 를 그대로 옮기면 됩니다. `@figma/astraui` 의존성은 쓰지 않습니다(모달 자체 구현).
