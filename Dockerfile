FROM node:22-alpine AS builder
RUN apk add --no-cache libc6-compat python3 make g++
WORKDIR /app

# Copy source first so workspace symlinks resolve correctly
COPY . .

ENV NEXT_TELEMETRY_DISABLED=1
ENV NEXT_IGNORE_INCORRECT_LOCKFILE=1
ENV NODE_OPTIONS=--max-old-space-size=4096
RUN npm install && npm run build

# --- runner: minimal production image ---
FROM node:22-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN addgroup --system --gid 1001 nodejs && \
    adduser  --system --uid 1001 nextjs

# Standalone server + static assets
COPY --from=builder --chown=nextjs:nodejs /app/apps/deploy-web/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/apps/deploy-web/.next/static     ./apps/deploy-web/.next/static
COPY --from=builder --chown=nextjs:nodejs /app/apps/deploy-web/public           ./apps/deploy-web/public

USER nextjs

EXPOSE 3000
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

CMD ["node", "apps/deploy-web/server.js"]
