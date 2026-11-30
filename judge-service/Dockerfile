FROM node:20-alpine

RUN apk add --no-cache python3 g++ openjdk17-jdk

WORKDIR /app
COPY package*.json ./
RUN npm install --omit=dev
COPY . .

RUN addgroup -S runner && adduser -S runner -G runner
USER runner

EXPOSE 5001
CMD ["node", "server.js"]
