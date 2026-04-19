# 청약콕 (CheongyakKok)

공고 주택 목록 파일(PDF·Excel·CSV)을 업로드해 파싱하고, 필터·지도·직장(회사) 주소 기준 거리로 세대를 보는 웹 앱입니다.  
**NestJS** 백엔드(파싱·지오코딩 API)와 **React(Vite) + Tailwind** 프론트로 구성된 모노레포입니다. DB는 사용하지 않습니다.

## 구성

| 구분 | 기술 |
|------|------|
| 백엔드 | Node.js, NestJS, exceljs, pdf-parse, (선택) OpenAI 호환 API·카카오 지오코딩 |
| 프론트엔드 | React, TypeScript, Vite, Tailwind CSS |
| 인프라(선택) | Docker Compose(API, 정적 웹) |

## 빠른 시작

→ **[docs/README.md](./docs/README.md)** (환경 변수, 로컬/Docker)

요약:

1. 루트에서 `npm install`
2. `backend/.env` 설정(`.env.example` 참고). PDF 파싱에는 `OPENAI_API_KEY` 필요.
3. 루트에서 `npm run dev` 또는 Docker로 `npm run docker:up`

## 루트 npm 스크립트

| 명령 | 설명 |
|------|------|
| `npm run dev` | API + 프론트 동시 개발 모드 |
| `npm run build` | 백엔드·프론트 순차 빌드 |
| `npm run lint` | 양쪽 린트 |
| `npm run test` | 백엔드 테스트 |
| `npm run test:e2e` | 프론트 Playwright E2E |
| `npm run docker:up` | Docker Compose 기동 |
| `npm run docker:down` | Docker Compose 종료 |

## 문서

- [프론트엔드 README](./frontend/README.md)
- [백엔드 README](./backend/README.md)
- [구동 방법·Docker (상세)](./docs/README.md)

## 라이선스

비공개 프로젝트로 설정되어 있으면 저장소 정책에 따릅니다.
