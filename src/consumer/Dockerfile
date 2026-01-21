FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
COPY prisma ./prisma/

RUN npm install

COPY . .

# Generate Prisma Client
RUN npx prisma generate

CMD ["sh", "-c", "npx prisma db push && npx ts-node src/consumer/index.ts"]
