# syntax=docker/dockerfile:1.7

ARG NODE_VERSION=22
ARG NGINX_VERSION=1.27-alpine

#############
# FRONTEND BUILD
#############

FROM node:${NODE_VERSION}-alpine AS frontend-build

WORKDIR /app

RUN corepack enable

COPY frontend/package.json ./
COPY frontend/package-lock.json* ./
COPY frontend/yarn.lock* ./
COPY frontend/pnpm-lock.yaml* ./

RUN --mount=type=cache,target=/root/.npm \
    if [ -f package-lock.json ]; then npm ci; \
    elif [ -f yarn.lock ]; then yarn install --frozen-lockfile; \
    elif [ -f pnpm-lock.yaml ]; then pnpm install --frozen-lockfile; \
    else npm install; \
    fi

COPY frontend/ ./

RUN if grep -q '"relay"' package.json; then npm run relay; else echo "No relay script"; fi \
    && npm run build

#############
# NGINX
#############

FROM nginx:${NGINX_VERSION}

COPY nginx/templates /etc/nginx/templates
COPY nginx/prod.conf.template /etc/nginx/templates/nginx.conf.template

COPY --from=frontend-build /app/dist /usr/share/nginx/html
