FROM node:20-alpine AS base
WORKDIR /app

COPY package*.json ./
RUN npm ci --no-audit --no-fund

COPY . .
RUN npm run db:generate && npm run build

EXPOSE 3000
ENV PORT=3000
CMD ["npm", "start"]


