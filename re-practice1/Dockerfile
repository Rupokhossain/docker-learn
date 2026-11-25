FROM node:20-slim
WORKDIR /app
COPY package*.json ./
RUN npm install

COPY prisma ./prisma/
COPY prisma.config.ts ./
RUN DATABASE_URL="postgresql://dummy:dummy@localhost:5432/dummy" npx prisma generate

COPY . .
EXPOSE 3000
CMD ["npm", "start"]