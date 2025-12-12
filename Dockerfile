# 1. Use official Node.js image
FROM node:18-alpine AS base
WORKDIR /app

# 2. Install dependencies separately for caching
FROM base AS deps
COPY package.json package-lock.json ./
RUN npm install

# 3. Build the Next.js project
FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# 4. Run the Next.js production server
FROM base AS runner
ENV NODE_ENV=production

# Next.js needs .next/static during runtime
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/node_modules ./node_modules

EXPOSE 3000
CMD ["npm", "start"]
