module.exports = {
  apps: [{
    name: 'thesun-nextjs',
    script: 'npm',
    args: 'run start',
    cwd: '/root/thesun-nextjs',
    instances: 1,
    exec_mode: 'fork',
    env: {
      NODE_ENV: 'production',
      PORT: 3000,
      WORDPRESS_API_URL: 'http://190.254.2.225/wp-json/wp/v2',
      WORDPRESS_GRAPHQL_URL: 'http://190.254.2.225/graphql',
    },
    error_file: '/var/log/thesun-nextjs-error.log',
    out_file: '/var/log/thesun-nextjs-out.log',
    log_file: '/var/log/thesun-nextjs-combined.log',
    time: true,
    max_memory_restart: '1G',
    restart_delay: 4000,
    max_restarts: 10,
    min_uptime: '10s',
    env_production: {
      NODE_ENV: 'production',
      PORT: 3000,
    },
  }],
};