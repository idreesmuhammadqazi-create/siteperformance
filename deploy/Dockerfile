# Stage 1: Frontend Build
FROM node:18-slim AS frontend-build

WORKDIR /frontend-build

# Copy frontend package files
COPY frontend/package*.json ./
RUN npm ci

# Copy frontend source and build
COPY frontend/ ./
RUN npm run build

# Stage 2: Production Image
FROM node:18-slim AS production

WORKDIR /app

# Install system dependencies: nginx, gettext-base (for envsubst), and Chromium dependencies
RUN apt-get update && apt-get install -y \
    nginx \
    gettext-base \
    chromium \
    chromium-sandbox \
    fonts-liberation \
    libasound2 \
    libatk-bridge2.0-0 \
    libatk1.0-0 \
    libatspi2.0-0 \
    libcups2 \
    libdbus-1-3 \
    libdrm2 \
    libgbm1 \
    libgtk-3-0 \
    libnspr4 \
    libnss3 \
    libwayland-client0 \
    libxcomposite1 \
    libxdamage1 \
    libxfixes3 \
    libxkbcommon0 \
    libxrandr2 \
    xdg-utils \
    --no-install-recommends \
    && rm -rf /var/lib/apt/lists/*

# Set environment variables
ENV PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true
ENV PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium
ENV NODE_ENV=production

# Backend setup
COPY backend/package*.json ./backend/
WORKDIR /app/backend
RUN npm ci --only=production

# Install PM2 globally
RUN npm install -g pm2

# Copy backend source code
COPY backend/ ./

# Frontend setup - copy built files from Stage 1
COPY --from=frontend-build /frontend-build/dist /usr/share/nginx/html

# Copy configuration files
WORKDIR /app
COPY deploy/ecosystem.config.js ./ecosystem.config.js
COPY deploy/nginx.conf.template ./nginx.conf.template
COPY deploy/start.sh ./start.sh

# Make startup script executable
RUN chmod +x ./start.sh

# Remove default nginx configurations
RUN rm -f /etc/nginx/sites-enabled/default /etc/nginx/conf.d/default.conf

# Expose port (Cloud Run will use PORT env var at runtime)
EXPOSE 8080

# Start container with startup script
CMD ["/app/start.sh"]
