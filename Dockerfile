FROM node:22-alpine

WORKDIR /app

# Install exact versions from the lockfile
COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

EXPOSE 2000
CMD ["sh", "./bin/start.sh"]
