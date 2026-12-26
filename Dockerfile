# syntax=docker/dockerfile:1.7

FROM node:22-alpine AS builder

ARG SITE=qishusolution

ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"

RUN corepack enable

WORKDIR /app

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY sites ./sites
RUN pnpm install --frozen-lockfile --filter "./sites/${SITE}"...
RUN pnpm --dir "sites/${SITE}" build

FROM nginx:1.27-alpine AS runtime

ARG SITE=qishusolution

COPY sites/${SITE}/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/sites/${SITE}/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
