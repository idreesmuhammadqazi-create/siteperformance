#!/bin/bash

# Exit on error and show executed commands
set -e
set -x

# Set default PORT if not provided (Cloud Run always sets this, but useful for local testing)
export PORT=${PORT:-8080}

# Process nginx configuration template
envsubst '${PORT}' < /app/nginx.conf.template > /etc/nginx/conf.d/default.conf

# Start PM2 in foreground mode (required for containers)
exec pm2-runtime start /app/ecosystem.config.js
