# 청약콕 — 백엔드

NestJS·Prisma·PostgreSQL 기반 REST API입니다. 공고·세대 CRUD, 엑셀 업로드 파싱을 제공합니다.

## 스택

- NestJS 11, TypeScript
- Prisma ORM 7, PostgreSQL
- `pg` + `@prisma/adapter-pg`(Prisma 7 드라이버 어댑터)
- exceljs(엑셀 파싱)

## 사전 준비

- Node.js 20+
- PostgreSQL 16 (또는 Docker로 `backend/docker-compose.yml`의 Postgres만 실행)

## 설치

저장소 **루트**에서 워크스페이스와 함께 설치하는 것을 권장합니다.

```bash
cd ..   # cheongyakkok 루트
npm install
```

이 폴더만 단독으로 쓸 경우:

```bash
cd backend
npm install
```

## 환경 변수

```bash
cp .env.example .env
```

| 변수 | 설명 |
|------|------|
| `DATABASE_URL` | PostgreSQL 연결 문자열 |
| `PORT` | HTTP 포트(기본 3000) |
| `CORS_ORIGIN` | (선택) 허용 출처, 쉼표 구분 |

## 데이터베이스

Postgres가 떠 있는 상태에서:

```bash
npm run prisma:generate
npx prisma migrate deploy
npm run prisma:seed
```

- **시드**: 모의 공고·세대 데이터 삽입(스크립트는 기존 데이터 삭제 후 재삽입할 수 있음).
- **개발 중 스키마 변경**: `npm run prisma:migrate`(대화형 `migrate dev`)를 사용할 수 있습니다.

## 실행

개발(워치):

```bash
npm run start:dev
```

프로덕션 빌드 후:

```bash
npm run build
npm run start:prod
```

- API 예: `http://localhost:3000`
- 헬스: `GET /health`

## 주요 HTTP 엔드포인트

| 메서드 | 경로 | 설명 |
|--------|------|------|
| `GET` | `/announcements` | 공고 목록(`region`, `status`, `listingType` 쿼리) |
| `GET` | `/announcements/:id` | 공고 상세 + 세대 목록 |
| `POST` | `/upload-excel` | 엑셀 업로드(`multipart`: `file`, `announcementId`) |

## 테스트

```bash
npm run test        # 단위 테스트
npm run test:e2e    # Jest E2E
```

## Docker

API 이미지는 `Dockerfile`과 루트 `docker-compose.yml`의 `api` 서비스를 참고하세요.  
컨테이너 기동 시 `prisma migrate deploy` 후 서버가 시작됩니다.

Postgres **만** 로컬에서 띄우려면:

```bash
docker compose up -d
```

(`backend/docker-compose.yml`)

## 전체 구동 안내

프론트와 함께 로컬/Docker로 띄우는 방법은 **[../docs/README.md](../docs/README.md)** 를 보세요.
