# 청약콕 — 프론트엔드

React(Vite)·TypeScript·Tailwind CSS 기반의 청약콕 웹 UI입니다.

## 스택

- React 19, TypeScript
- Vite 8
- Tailwind CSS v4 (`@tailwindcss/vite`)
- TanStack Query, TanStack Table
- React Router
- Playwright(E2E)

## 사전 준비

- Node.js 20+
- 백엔드 API가 동작 중이어야 목록·상세 데이터를 불러올 수 있습니다.

## 설치

저장소 **루트**에서 워크스페이스와 함께 설치하는 것을 권장합니다.

```bash
cd ..   # cheongyakkok 루트
npm install
```

이 폴더만 단독으로 쓸 경우:

```bash
cd frontend
npm install
```

## 환경 변수

```bash
cp .env.example .env
```

| 변수 | 설명 |
|------|------|
| `VITE_API_URL` | **프로덕션 빌드**용 API 베이스 URL (`npm run dev`에서는 사용하지 않음) |
| `VITE_DEV_API_URL` | (선택) 개발 서버에서만 다른 호스트 API로 직접 요청할 때 |

## 개발 서버

```bash
npm run dev
```

브라우저에서 Vite가 안내하는 주소(기본 **http://127.0.0.1:5173**)로 접속합니다.

루트에서 프론트만 실행하려면:

```bash
npm run dev -w frontend
```

## 빌드·프리뷰

```bash
npm run build
npm run preview
```

## 기타 스크립트

| 명령 | 설명 |
|------|------|
| `npm run lint` | ESLint |
| `npm run test:e2e` | Playwright 테스트(Chromium) |

Playwright 브라우저 최초 설치:

```bash
npx playwright install chromium
```

## Docker

프로덕션용 이미지는 `Dockerfile`과 루트 `docker-compose.yml`의 `web` 서비스를 참고하세요.

## 전체 구동 안내

백엔드·DB 설정을 포함한 통합 절차는 **[../docs/README.md](../docs/README.md)** 를 보세요.
