module.exports = {
  apps: [
    {
      name: "inclusive-global", // PM2 process name
      // 必须用绝对路径的 npm:pm2 对已存在的 app 不会更新 script path,
      // 而原先写 "script: npx" 会被解析成 npm 并把 --port/--host 当成 npm 配置吃掉
      // (2026-12-03 实测)。package.json 里已有 "preview": "vite preview" 脚本。
      // 用系统级 node 的稳定软链 /usr/local/node(指向 /usr/local/node-v24.23.0-linux-x64),
      // 以后升 node 只换软链,这里和 pm2-root.service 都不用改。
      script: "/usr/local/node/bin/npm",
      args: "run preview -- --port 8080 --host 0.0.0.0", // production preview, port 8080 (matches nginx upstream for inclusive.com.cn /)
      cwd: "/srv2/inclusive-global", // working directory on Aliyun
      max_memory_restart: "1G", // auto-restart on OOM
      log_date_format: "YYYY-MM-DD HH:mm:ss", // log timestamp format
      env: {
        NODE_ENV: "production", // run mode
        // 安全:加载 Vite 防御守卫,拦截 RCE 利用路径与已知 C2(2026-12-03 事件后加装)
        NODE_OPTIONS: "--require /opt/vite_guard.cjs"
      }
    }
  ]
};
