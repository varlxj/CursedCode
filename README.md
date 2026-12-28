# CURSEDCODE // 离经叛道软件档案馆

搜索全网最离经叛道、有趣、癫狂的软件项目：收录那些「没人要求他们写，但他们偏偏用极高技术力硬搓出来」的野生代码、反常识工具、奇葩编程语言与赛博行为艺术。

🌐 **在线访问**：https://cursedcode.cloud.run

## 当前版本 (v0.2)

- **实时档案库（Firestore）**：所有项目与点赞投票均持久化存储在 Firestore，支持实时同步
- **社区投稿 & 点赞（Google 登录）**：访客可免登录自由浏览、检索、随机抽取；投稿新项目或点赞「🔥 够癫」时自动触发 Google 登录
- **最小权限安全规则**：见 [`firestore.rules`](./firestore.rules) 与数据模型蓝图 [`firebase-blueprint.json`](./firebase-blueprint.json)

## 本地运行

1. 复制 [`firebase-applet-config.example.json`](./firebase-applet-config.example.json) 为 `firebase-applet-config.json` 并填入你的项目配置。
2. 安装依赖并启动：

```bash
npm install
npm start
```

默认监听 `http://localhost:8080`（可通过环境变量 `PORT` 指定端口）。
