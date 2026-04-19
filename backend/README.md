# 청약콕 — 백엔드

NestJS 기반 API입니다. 주택 목록 파일을 업로드하면 **DB에 저장하지 않고** 파싱 결과(행·열 매핑)를 JSON으로 돌려줍니다. 지오코딩은 카카오 API(선택), 열 매핑·PDF 텍스트에서 세대 추출은 LLM(선택)을 사용합니다.

## 스택

- NestJS 11, TypeScript
- exceljs(xlsx/xls/csv), pdf-parse + LLM(PDF)
- axios(지오코딩 등)

## 사전 준비

- Node.js 20+

## 데이터베이스

**PostgreSQL은 사용하지 않습니다.** 예전 스택에서 Postgres 컨테이너만 띄워 두었다면 API와 무관하므로 중지·삭제해도 됩니다.

```bash
docker stop cheongyakkok-postgres-1 2>/dev/null || true
# 또는 예전 프로젝트 이름의 postgres 컨테이너: docker ps 로 확인 후 docker stop / docker rm
```

## 설치

저장소 **루트**에서 워크스페이스와 함께 설치하는 것을 권장합니다.

```bash
cd ..   # cheongyakkok 루트
npm install
```

## 환경 변수

```bash
cp .env.example .env
```

| 변수 | 설명 |
|------|------|
| `PORT` | HTTP 포트(기본 3000) |
| `CORS_ORIGIN` | (선택) 허용 출처, 쉼표 구분 |
| `OPENAI_API_KEY` | PDF 세대 추출·엑셀 열 LLM 매핑 등(미설정 시 키워드 매핑 위주) |
| `KAKAO_API_KEY` | 주소→좌표(미설정 시 좌표는 목(mock) 값) |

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
| `POST` | `/parse-housing` | 주택 목록 파일(`multipart`: `file`) — xlsx/xls/csv/pdf |

## 테스트

```bash
npm run test        # 단위 테스트
npm run test:e2e    # Jest E2E
```

## Docker

`Dockerfile`과 저장소 루트 `docker-compose.yml`의 `api` 서비스를 참고하세요. 이미지는 `node dist/main.js`로 기동합니다.

## 전체 구동 안내

프론트와 함께 로컬/Docker로 띄우는 방법은 **[../docs/README.md](../docs/README.md)** 를 보세요.
