/** @type {import('pm2').StartOptions} */
module.exports = {
  apps: [
    {
      name: 'frontend-portfolio',
      script: '.output/server/index.mjs',
      interpreter: 'node',
      cwd: './',
      exec_mode: 'fork',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '512M',
      kill_timeout: 5000,
      time: true,
      env: {
        NODE_ENV: 'production',
        HOST: '127.0.0.1',
        PORT: '3000'
      },
      env_production: {
        NODE_ENV: 'production',
        HOST: '127.0.0.1',
        PORT: '3000'
      }
    }
  ]
}
