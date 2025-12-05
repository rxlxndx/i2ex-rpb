FROM node:20 AS build 

WORKDIR /app 

COPY package*.json ./

RUN npm install

COPY . .

ARG API_HOST=localhost
ARG API_PORT=8086
ARG API_BASE=/api/imc

ENV VITE_API_HOST=$API_HOST
ENV VITE_API_PORT=$API_PORT
ENV VITE_API_BASE=$API_BASE

RUN echo "=== Variables de entorno para el build ===" && \
    echo "VITE_API_HOST: $VITE_API_HOST" && \
    echo "VITE_API_PORT: $VITE_API_PORT" && \
    echo "VITE_API_BASE: $VITE_API_BASE" && \
    npm run build

FROM nginx:alpine

COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]