FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
# package-lock.json not present; use npm install for reproducible build in this setup
RUN npm install --production --no-audit --no-fund
COPY . .
EXPOSE 4000
CMD ["node", "index.js"]

