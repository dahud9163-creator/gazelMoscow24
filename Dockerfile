FROM node:18-alpine

WORKDIR /app

# Копируем package files
COPY package*.json ./

# Устанавливаем зависимости
RUN npm ci --only=production

# Копируем приложение
COPY . .

# Expose port
EXPOSE 5000

# Запуск приложения
CMD ["npm", "start"]
