// PM2 Ecosystem Configuration
// For production deployment on VPS/aaPanel

module.exports = {
  apps: [
    {
      name: "logicaltriangle",
      script: "node_modules/next/dist/bin/next",
      args: "start",
      cwd: "/var/www/logicaltriangle",
      instances: "max", // Use all available CPU cores
      exec_mode: "cluster", // Enable cluster mode for load balancing
      env: {
        NODE_ENV: "production",
        PORT: 3000,
      },
      env_production: {
        NODE_ENV: "production",
        PORT: 3000,
      },
      // Logging
      log_date_format: "YYYY-MM-DD HH:mm:ss Z",
      error_file: "/var/log/pm2/logicaltriangle-error.log",
      out_file: "/var/log/pm2/logicaltriangle-out.log",
      merge_logs: true,
      // Restart policy
      max_restarts: 10,
      min_uptime: "10s",
      max_memory_restart: "500M",
      // Watch (disable in production)
      watch: false,
      ignore_watch: ["node_modules", ".next", "logs"],
      // Graceful shutdown
      kill_timeout: 5000,
      wait_ready: true,
      listen_timeout: 10000,
    },
  ],

  // Deployment configuration (optional)
  deploy: {
    production: {
      user: "deploy",
      host: ["your-server-ip"],
      ref: "origin/main",
      repo: "git@github.com:your-org/frontend.git",
      path: "/var/www/logicaltriangle",
      "pre-deploy-local": "",
      "post-deploy":
        "npm ci && npm run build && pm2 reload ecosystem.config.js --env production",
      "pre-setup": "",
      env: {
        NODE_ENV: "production",
      },
    },
  },
};
