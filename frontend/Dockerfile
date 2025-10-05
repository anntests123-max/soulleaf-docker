# Стадия сборки
FROM node:18-alpine AS builder

WORKDIR /app

# Копируем package.json
COPY package*.json ./
RUN npm install

# Копируем исходный код
COPY . .
RUN npm run build

# Стадия продакшн
FROM nginx:alpine

# Копируем собранное приложение
COPY --from=builder /app/build /usr/share/nginx/html

# Копируем конфиг nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]