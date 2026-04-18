# 청약콕 (CheongyakKok)

LH·SH 등 청약 공고와 세대 목록을 모아 보는 웹 서비스 MVP입니다.  
**NestJS + PostgreSQL(Prisma)** 백엔드와 **React(Vite) + Tailwind** 프론트엔드로 구성된 모노레포입니다.

## 구성

| 구분 | 기술 |
|------|------|
| 백엔드 | Node.js, NestJS, Prisma, PostgreSQL, exceljs |
| 프론트엔드 | React, TypeScript, Vite, Tailwind CSS, TanStack Query / Table |
| 인프라(선택) | Docker Compose(Postgres, API, 정적 웹) |

## 빠른 시작

**구동 절차(환경 변수, DB, 마이그레이션, 스크립트)는 다음 문서를 참고하세요.**

→ **[docs/README.md](./docs/README.md)** (구동·Docker 안내)

요약:

1. 루트에서 `npm install`
2. PostgreSQL 실행(Docker 또는 로컬)
3. `backend`에서 `.env` 설정 후 `prisma migrate deploy` · 필요 시 `prisma db seed`
4. 루트에서 `npm run dev` 또는 `backend` / `frontend` 각각 실행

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
