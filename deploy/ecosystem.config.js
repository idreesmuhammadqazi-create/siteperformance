module.exports = {
  apps: [
    {
      name: 'backend',
      script: '/app/backend/src/index.js',
      interpreter: 'node',
      cwd: '/app/backend',
      instances: 1,
      autorestart: true,
      max_restarts: 10,
      min_uptime: '10s',
      env: {
        PORT: 3001,
        NODE_ENV: 'production',
        PUPPETEER_SKIP_CHROMIUM_DOWNLOAD: 'true',
        PUPPETEER_EXECUTABLE_PATH: '/usr/bin/chromium',
        FRONTEND_URL: process.env.FRONTEND_URL || ''
      }
    },
    {
      name: 'nginx',
      script: '/usr/sbin/nginx',
      args: ['-g', 'daemon off;'],
      instances: 1,
      autorestart: true,
      max_restarts: 10,
      min_uptime: '10s',
      kill_timeout: 5000
    }
  ]
};
