#!/usr/bin/env bash
# 프로젝트 의존성/락파일을 맞춘 뒤 Docker 스택을 재빌드·기동합니다.
# (backend는 Docker가 backend/package-lock.json 만 복사하므로 --no-workspaces 로 락 동기화 필요)
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

echo "==> backend/package-lock.json 동기화 (Dockerfile npm ci용)"
( cd backend && npm install --no-workspaces )

echo "==> 루트 워크스페이스 install (로컬 npm run dev 정합성)"
npm install

echo "==> Docker Compose 재빌드 및 백그라운드 기동"
docker compose up --build -d

echo "==> 완료."
echo "    로그: docker compose logs -f api"
echo "    DB 마이그레이션(필요 시): docker compose exec api npx prisma migrate deploy"
