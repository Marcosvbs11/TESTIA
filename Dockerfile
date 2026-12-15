FROM node:22-slim

WORKDIR /app

COPY package*.json ./
RUN npm install

RUN npx playwright install --with-deps chromium

COPY site/ ./site/
COPY tests/ ./tests/
COPY playwright.config.js ./

CMD ["npm", "test"]