# 청약콕 — 프론트엔드·백엔드 구동 방법

이 문서는 로컬 개발 환경에서 API(Vite·NestJS)와 데이터베이스(PostgreSQL)를 실행하는 절차를 정리합니다.

## 사전 요구 사항

- **Node.js** 20 이상(권장 22.x)
- **npm** 9 이상(워크스페이스 사용)
- **PostgreSQL 16** — 직접 설치하거나 Docker로 실행
- (선택) **Docker** — Postgres만 또는 전체 스택(루트 `docker-compose.yml`)

## 저장소 루트에서 한 번에 설치

프로젝트 최상위(`cheongyakkok/`)에서 의존성을 설치합니다.

```bash
cd cheongyakkok
npm install
```

이후 `backend`, `frontend` 워크스페이스가 함께 연결됩니다.

---

## 1. 데이터베이스(PostgreSQL) 준비

### 방법 A: 백엔드 폴더의 Compose(Postgres만)

```bash
cd backend
docker compose up -d
```

호스트에서 붙을 포트: **5433**(컨테이너 내부는 5432)  
사용자/DB/비밀번호: `cheongyakkok` / `cheongyakkok` / `cheongyakkok` (`backend/docker-compose.yml` 참고)

### 방법 B: 루트 Compose(전체 스택)

[3. Docker로 전체 실행](#3-docker로-전체-실행)을 참고하세요.

---

## 2. 백엔드(NestJS) 구동

### 환경 변수

```bash
cd backend
cp .env.example .env
```

`.env`의 `DATABASE_URL`이 실제 Postgres 주소와 일치하는지 확인합니다.  
Docker(Postgres만)를 쓰는 경우 `.env.example` 기본값을 그대로 쓰면 됩니다.

### 마이그레이션·Prisma 클라이언트·시드(최초 1회 및 스키마 변경 시)

```bash
cd backend
npm run prisma:generate
npx prisma migrate deploy
npm run prisma:seed
```

- `migrate deploy`: 적용되지 않은 마이그레이션을 DB에 반영합니다.
- `prisma:seed`: 모의 공고·세대 데이터를 넣습니다(시드 스크립트 기준).

### 개발 모드(API)

```bash
cd backend
npm run start:dev
```

- API 기본 주소: **http://localhost:3000**
- 헬스 체크: `GET http://localhost:3000/health`

### 프로덕션 빌드 후 실행

```bash
cd backend
npm run build
npm run start:prod
```

### 유용한 스크립트

| 명령 | 설명 |
|------|------|
| `npm run start:dev` | 개발(워치 모드) |
| `npm run build` | Nest 빌드 |
| `npm run start:prod` | 빌드 결과 실행 |
| `npm run prisma:generate` | Prisma Client 생성 |
| `npm run prisma:migrate` | 개발용 마이그레이션 대화형(`migrate dev`) |
| `npm run prisma:seed` | DB 시드 |
| `npm run test` | 단위 테스트 |
| `npm run test:e2e` | Jest E2E(헬스 등) |

---

## 3. 프론트엔드(Vite + React) 구동

### 환경 변수

```bash
cd frontend
cp .env.example .env
```

- `VITE_API_URL`: 브라우저가 호출할 API 베이스 URL  
  로컬에서 백엔드를 `3000`에 띄우면 기본값 `http://localhost:3000` 그대로 사용하면 됩니다.

### 개발 서버

```bash
cd frontend
npm run dev
```

- 기본 주소: **http://127.0.0.1:5173** (Vite 안내에 따름)

### 빌드·프리뷰

```bash
cd frontend
npm run build
npm run preview
```

### 유용한 스크립트

| 명령 | 설명 |
|------|------|
| `npm run dev` | 개발 서버 |
| `npm run build` | 프로덕션 빌드 |
| `npm run preview` | 빌드 결과 미리보기 |
| `npm run lint` | ESLint |
| `npm run test:e2e` | Playwright E2E |

---

## 4. 루트에서 API + 웹 동시 실행

DB가 떠 있는 상태에서 저장소 루트에서:

```bash
cd cheongyakkok
npm run dev
```

- 백엔드: `npm run start:dev -w backend`
- 프론트: `npm run dev -w frontend`

프론트 `.env`의 `VITE_API_URL`이 백엔드와 맞는지 확인하세요.  
CORS가 필요하면 백엔드 환경 변수 `CORS_ORIGIN`에 프론트 출처(예: `http://localhost:5173`)를 넣을 수 있습니다. 설정하지 않으면 개발 편의상 넓게 허용될 수 있습니다.

---

## 5. Docker로 전체 실행(Postgres + API + Nginx 정적)

저장소 루트에서:

```bash
cd cheongyakkok
npm run docker:up
# 또는
docker compose up --build
```

- **웹(UI)**: http://localhost:8080  
- **API**: http://localhost:3000  
- **Postgres**: 컨테이너 간은 `postgres:5432`, **호스트에서 접속**할 때는 `localhost:5433`(루트 `docker-compose.yml` 기준, 5432 충돌 방지)

프론트 이미지 빌드 시 `VITE_API_URL`은 기본 `http://localhost:3000`으로 박힙니다(브라우저가 호스트의 API로 요청).

**최초 모의 데이터**가 필요하면 API 컨테이너가 뜬 뒤:

```bash
docker compose exec api npx prisma db seed
```

종료:

```bash
npm run docker:down
```

---

## 6. 문제 해결 요약

| 증상 | 확인 |
|------|------|
| API 연결 실패 | `VITE_API_URL`, 백엔드 실행 여부, 방화벽 |
| Prisma 오류 | `DATABASE_URL`, Postgres 기동, `prisma migrate deploy` |
| 마이그레이션 충돌 | 개발 DB 초기화 여부·마이그레이션 이력 점검 |
| CORS | `CORS_ORIGIN`에 프론트 URL 추가 |
| Docker 빌드 `npm ci` / lock file 불일치 | 아래 **6.1** 참고 |

### 6.1 Docker에서 `web` 이미지 빌드 시 npm / lock 오류

- **로컬 lock과 컨테이너(OS·npm 버전) 불일치**로 `npm ci`가 실패하는 경우가 있습니다(예: `@emnapi/*` 등 transitive 패키지).
- 프론트 Docker 빌드는 **`package-lock.json`을 복사하지 않고** `package.json`만으로 `npm install` 해 Linux용 네이티브 의존성(lightningcss 등)이 빠지지 않게 합니다.
- 프론트 **빌드 스테이지**는 Tailwind/lightningcss 네이티브 모듈 호환을 위해 **Debian(`bookworm-slim`)** 이미지를 씁니다(정적 파일 서빙은 nginx Alpine 그대로).
- 로컬에서만 lock을 맞추고 싶다면:

```bash
cd cheongyakkok
npm install --prefix frontend
npm install   # 루트 워크스페이스 lock 정합성 유지
```

더 자세한 패키지별 설명은 `backend/README.md`, `frontend/README.md`를 참고하세요.
