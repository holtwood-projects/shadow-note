**English** | [中文](#chinese)

<a id="top"></a>

# ShadowNote

A small end-to-end encrypted note synchronization app. Notes are encrypted in the browser; the server stores and relays ciphertext but does not have the key. It is designed for lightweight self-hosting and does not use traditional accounts.

![ShadowNote in the browser](./docs/screenshots/browser.png)

## How it works

- AES-256-GCM encryption on the client
- A 12-word BIP39 mnemonic is used to recover and synchronize keys across devices
- Real-time updates over Socket.IO, with offline-first behavior
- Conflict detection with a manual resolution interface
- Redis primary storage with SQLite fallback in the default deployment

Keep the mnemonic safe. It never leaves your device, and neither the server nor the project maintainer can recover notes without it.

## Self-host

Requires Docker. One command starts the frontend, sync API, and Redis persistence:

```bash
docker compose up -d --build
```

Open <http://localhost:8080>.

The bundled nginx serves the SPA and proxies `/socket.io` to the API on the same origin, so there is no extra CORS setup. For production, put your TLS proxy in front and adjust the public origin, port, and log level in `.env`; see `.env.example` and [docs/self-hosting.md](./docs/self-hosting.md).

```text
browser ──HTTPS──> reverse proxy ──> web (nginx SPA + /socket.io proxy)
                                      └──> api (Express + Socket.IO) ──> redis / sqlite
```

## Develop

Requires Node.js 20 or newer.

```bash
# API: http://localhost:3002
cd apps/api && npm ci && npm start

# Web: http://localhost:5173
cd apps/web && npm ci && npm run dev
```

Checks:

```bash
npm test
npm run lint
npm run build
```

Architecture notes are in [ARCHITECTURE.md](./ARCHITECTURE.md).

## License

[MIT](./LICENSE)

---

<a id="chinese"></a>
[English](#top) | **中文**

# ShadowNote / 影子笔记

一个小型端到端加密笔记同步应用。笔记在浏览器里加密，服务器只存储和转发密文、拿不到密钥。项目面向轻量自托管，不使用传统账号体系。

![浏览器中的 ShadowNote](./docs/screenshots/browser.png)

## 工作方式

- 客户端使用 AES-256-GCM 加密
- 用 12 个 BIP39 助记词恢复密钥，并在多设备间同步
- 通过 Socket.IO 实时同步，离线时也能先写后同步
- 冲突检测和手动处理界面
- 默认部署以 Redis 为主存储，SQLite 作为故障回退

请妥善保存助记词。它不会离开你的设备；没有它，服务器和项目维护者都无法恢复笔记。

## 自部署

需要 Docker。下面这条命令会同时启动前端、同步 API 和 Redis 持久化：

```bash
docker compose up -d --build
```

打开 <http://localhost:8080>。

内置 nginx 会托管前端页面，并把 `/socket.io` 代理到同源的 API，因此不需要额外处理 CORS。正式部署时，请在前面放 TLS 反向代理，并按 `.env.example` 调整公开域名、端口和日志级别；详细说明见 [docs/self-hosting.md](./docs/self-hosting.md)。

```text
浏览器 ──HTTPS──> 反向代理 ──> web（nginx 静态页 + /socket.io 代理）
                                 └──> api（Express + Socket.IO）──> redis / sqlite
```

## 本地开发

需要 Node.js 20 或更高版本。

```bash
# 后端：http://localhost:3002
cd apps/api && npm ci && npm start

# 前端：http://localhost:5173
cd apps/web && npm ci && npm run dev
```

检查命令：

```bash
npm test
npm run lint
npm run build
```

架构说明见 [ARCHITECTURE.md](./ARCHITECTURE.md)。

## 许可证

[MIT](./LICENSE)
