# syntax=docker/dockerfile:1

# Tailwind v4(lightningcss)는 musl(Alpine)용 네이티브 바이너리가 환경에 따라 누락되기 쉬워
# glibc(Debian) 빌드 스테이지 사용 — 런타임은 여전히 nginx:alpine
FROM node:22-bookworm-slim AS builder
WORKDIR /app

# package-lock.json은 macOS에서 만들어지면 lightningcss 등 Linux용 optional 패키지가
# lock에 빠져 Docker(Linux/arm64) 빌드가 깨질 수 있음 → lock 없이 이미지 안에서만 설치
COPY package.json ./
RUN npm install

COPY index.html vite.config.ts tsconfig.json tsconfig.app.json tsconfig.node.json eslint.config.js ./
COPY public ./public
COPY src ./src

ARG VITE_API_URL=http://localhost:3000
ENV VITE_API_URL=$VITE_API_URL
ARG VITE_KAKAO_MAP_KEY=
ENV VITE_KAKAO_MAP_KEY=$VITE_KAKAO_MAP_KEY

RUN npm run build

FROM nginx:1.27-alpine AS runner
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
