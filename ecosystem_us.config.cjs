module.exports = {
  apps: [
    {
      name: "inclusive-us",
      // 必须用绝对路径的 npm:pm2 对已存在的 app 不会更新 script path,
      // 而原先写 "script: npx" 会被解析成 npm 并把 --port/--host 当成 npm 配置吃掉
      // (2026-12-03 实测)。package.json 里已有 "preview": "vite preview" 脚本。
      script: "/usr/local/node-v24.10.0-linux-x64/bin/npm",
      args: "run preview -- --port 8040 --host 0.0.0.0",
      cwd: "/srv2/inclusive_us",
      max_memory_restart: "1G",
      log_date_format: "YYYY-MM-DD HH:mm:ss",
      env: {
        NODE_ENV: "production",
        // 安全:加载 Vite 防御守卫,拦截 RCE 利用路径与已知 C2(2026-12-03 事件后加装)
        NODE_OPTIONS: "--require /opt/vite_guard.cjs"
      }
    }
  ]
};
