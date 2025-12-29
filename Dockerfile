# Stage 1: Build Angular Frontend
FROM node:18-alpine AS frontend-build
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm install
COPY frontend/ ./
RUN npm run build -- --configuration production

# Stage 2: Setup Backend and Serve
FROM node:18-alpine
WORKDIR /app/backend

# Install dependencies
COPY backend/package*.json ./
RUN npm install --production

# Copy backend source
COPY backend/ ./

# Copy built frontend from Stage 1
COPY --from=frontend-build /app/frontend/dist/frontend ../frontend/dist/frontend

# Environment variables should be passed at runtime
ENV PORT=3000
EXPOSE 3000

CMD ["npm", "start"]
