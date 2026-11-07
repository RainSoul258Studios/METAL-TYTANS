FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
COPY backend/package.json backend/package.json
RUN npm install
COPY backend backend
RUN npm run build --workspace backend

FROM node:20-alpine AS runtime
ENV NODE_ENV=production
WORKDIR /app
COPY package*.json ./
COPY backend/package.json backend/package.json
RUN npm install --omit=dev
COPY --from=build /app/backend/dist backend/dist
WORKDIR /app/backend
EXPOSE 3000
CMD ["node", "dist/main.js"]
