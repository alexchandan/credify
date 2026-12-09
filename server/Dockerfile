# syntax=docker/dockerfile:1

# Build from the repository root: docker build -f server/Dockerfile .
FROM node:24-bookworm-slim AS base
ARG PNPM_VERSION=12.11.2
RUN npm install --global pnpm@${PNPM_VERSION}
WORKDIR /app

FROM base AS dependencies
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY client/package.json ./client/package.json
COPY server/package.json ./server/package.json
RUN --mount=type=cache,id=credify-pnpm,target=/pnpm/store \
    pnpm --filter server... install --frozen-lockfile --ignore-scripts --store-dir /pnpm/store

FROM dependencies AS build
COPY server/tsconfig.json server/tsconfig.build.json ./server/
COPY server/src ./server/src
RUN pnpm --dir server build
RUN --mount=type=cache,id=credify-pnpm,target=/pnpm/store \
    pnpm --filter server deploy --prod --ignore-scripts --store-dir /pnpm/store /out

FROM node:24-bookworm-slim AS production
ENV NODE_ENV=production \
    PORT=5000
WORKDIR /app
COPY --from=build --chown=node:node /out/node_modules ./node_modules
COPY --from=build --chown=node:node /app/server/package.json ./package.json
COPY --from=build --chown=node:node /app/server/dist ./dist
USER node
EXPOSE 5000
HEALTHCHECK --interval=30s --timeout=5s --start-period=60s --retries=3 \
    CMD node -e "fetch('http://127.0.0.1:' + process.env.PORT + '/health', { signal: AbortSignal.timeout(4000) }).then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"
CMD ["node", "dist/server.js"]
