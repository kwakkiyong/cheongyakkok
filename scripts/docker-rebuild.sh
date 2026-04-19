#!/usr/bin/env bash
# 의존성을 맞춘 뒤 Docker 스택(api + web)을 재빌드·기동합니다.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

echo "==> 워크스페이스 install"
npm install

echo "==> Docker Compose 재빌드 및 백그라운드 기동"
# web 빌드 인자 VITE_*: 루트 .env + frontend/.env 를 순서대로 치환(동일 키는 뒤 파일 우선)
env_args=()
[[ -f "$ROOT/.env" ]] && env_args+=(--env-file "$ROOT/.env")
[[ -f "$ROOT/frontend/.env" ]] && env_args+=(--env-file "$ROOT/frontend/.env")
docker compose "${env_args[@]}" up --build -d

echo "==> 완료."
echo "    로그: docker compose logs -f api"
