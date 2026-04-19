# 청약콕 — 프론트엔드·백엔드 구동 방법

로컬에서 API(NestJS)와 웹(Vite·React)을 실행하는 절차입니다. **데이터베이스는 없습니다.** 업로드한 파일은 메모리에서만 파싱됩니다.

## 사전 요구 사항

- **Node.js** 20 이상(권장 22.x)
- **npm** 9 이상(워크스페이스 사용)
- (선택) **Docker** — 루트 `docker-compose.yml`로 API + 정적 웹
- **PDF 업로드 파싱**: `OPENAI_API_KEY`(또는 호환 베이스 URL) 설정 권장

## 저장소 루트에서 한 번에 설치

```bash
cd cheongyakkok
npm install
```

이후 `backend`, `frontend` 워크스페이스가 함께 연결됩니다.

---

## 1. 백엔드(NestJS) 구동

### 환경 변수

```bash
cd backend
cp .env.example .env
```

`OPENAI_API_KEY`, `KAKAO_API_KEY` 등은 [backend/README.md](../backend/README.md) 표를 참고하세요.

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
| `npm run test` | 단위 테스트 |
| `npm run test:e2e` | Jest E2E |

---

## 2. 프론트엔드(Vite + React) 구동

### 환경 변수

```bash
cd frontend
cp .env.example .env
```

- `VITE_API_URL`: 브라우저가 호출할 API 베이스 URL(로컬 API가 3000이면 `http://localhost:3000`)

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

---

## 3. 루트에서 API + 웹 동시 실행

```bash
cd cheongyakkok
npm run dev
```

프론트 `.env`의 `VITE_API_URL`이 백엔드와 맞는지 확인하세요.  
CORS가 필요하면 백엔드 `CORS_ORIGIN`에 프론트 출처(예: `http://localhost:5173`)를 넣을 수 있습니다.

---

## 4. Docker로 실행(API + Nginx 정적 웹)

저장소 루트에서:

```bash
cd cheongyakkok
npm run docker:up
# 또는
docker compose up --build
```

- **웹(UI)**: http://localhost:8080  
- **API**: http://localhost:3000  

API 컨테이너는 `backend/.env`를 읽습니다. 프론트 빌드 시 `VITE_API_URL` 기본값은 `http://localhost:3000`입니다.

종료:

```bash
npm run docker:down
```

---

## 5. 문제 해결 요약

| 증상 | 확인 |
|------|------|
| API 연결 실패 | `VITE_API_URL`, 백엔드 실행 여부 |
| PDF 파싱 실패·빈 결과 | `OPENAI_API_KEY`, 원문 품질 |
| 지도·거리 이상 | `KAKAO_API_KEY`(미설정 시 좌표가 목 값) |
| CORS | `CORS_ORIGIN`에 프론트 URL 추가 |
| Docker 백엔드 빌드 | `backend/Dockerfile`은 `package.json` 기준 `npm install` 사용 |

더 자세한 내용은 `backend/README.md`, `frontend/README.md`를 참고하세요.
