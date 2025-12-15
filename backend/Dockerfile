# ==============================================
# Stage 1: Build
# ==============================================
FROM node:20-alpine AS builder

WORKDIR /app

RUN apk add --no-cache openssl

# 의존성 파일 복사
COPY package*.json ./
COPY prisma ./prisma/

# 의존성 설치
RUN npm install

# 소스 코드 복사
COPY . .

# Prisma 클라이언트 생성
# ENV DATABASE_URL="postgresql://user:password@localhost:5432/mydb?schema=public"
# RUN npx prisma generate
RUN DATABASE_URL="postgresql://dummy:dummy@localhost:5432/mydb" npx prisma generate

# TypeScript 빌드
RUN npm run build

# ==============================================
# Stage 2: Production
# ==============================================
FROM node:20-alpine

WORKDIR /app

# OpenSSL 호환 패키지 설치
RUN apk add --no-cache openssl curl wget

# 프로덕션 의존성만 설치
COPY package*.json ./
RUN npm ci --only=production && npm cache clean --force

# Prisma 파일 복사
COPY --from=builder /app/prisma ./prisma
# ENV DATABASE_URL="postgresql://user:password@localhost:5432/mydb?schema=public"
# RUN npx prisma generate
RUN DATABASE_URL="postgresql://dummy:dummy@localhost:5432/mydb" npx prisma generate

# 빌드된 파일 복사
COPY --from=builder /app/dist ./dist

# 업로드 디렉토리 생성
RUN mkdir -p /app/uploads /app/logs && \
    chown -R node:node /app

# 비root 유저로 실행
USER node

EXPOSE 4000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=40s --retries=3 \
    CMD node -e "require('http').get('http://localhost:4000/api/health', (r) => {process.exit(r.statusCode === 200 ? 0 : 1)})"

CMD ["node", "dist/main.js"]
