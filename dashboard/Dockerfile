FROM node:22-bookworm-slim AS build

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

ARG VITE_SERVER_URL=http://localhost:3000
ARG VITE_LISTENER_URL=http://localhost:5000

ENV VITE_SERVER_URL=${VITE_SERVER_URL}
ENV VITE_LISTENER_URL=${VITE_LISTENER_URL}

RUN npm run build

FROM nginx:alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]