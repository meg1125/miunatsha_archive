FROM node:22-alpine AS builder
WORKDIR /app
COPY package.json ./
COPY content ./content
COPY public ./public
COPY scripts ./scripts
COPY src ./src
RUN npm run build

FROM nginx:1.27-alpine
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
