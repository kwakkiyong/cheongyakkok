#!/usr/bin/env bash
# docker compose 시 루트 .env · frontend/.env 를 치환에 참여시켜 web 빌드 인자(VITE_*)가 비지 않게 함.
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

env_args=()
[[ -f "$ROOT/.env" ]] && env_args+=(--env-file "$ROOT/.env")
[[ -f "$ROOT/frontend/.env" ]] && env_args+=(--env-file "$ROOT/frontend/.env")

exec docker compose "${env_args[@]}" up --build "$@"
