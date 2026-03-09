# AI饮食伴侣

按你提供的 `ai-diet-companion.jsx` 需求实现：
- 前端：`uni-app`（多步骤建档 + 聊天页）
- 后端：`Node.js + Fastify + Prisma`
- 数据库：开发 `SQLite`，生产可切换 `PostgreSQL`

## 目录

- `frontend/` uni-app 前端
- `backend/` Fastify + Prisma 后端

## 已实现功能

1. 用户进入应用自动创建 `users` 记录（生成 `user_id`）
2. 分步填写信息：年龄、性别、身高、体重、地区、饮食习惯、饮食目标
3. 提交资料后进入聊天页面
4. 聊天页会主动请求推荐接口（按当前时段推荐午餐/晚餐等）
5. 对接 DeepSeek：
   - 配置 `DEEPSEEK_API_KEY` 时走真实 AI
   - 未配置时走后端兜底推荐文本

## 后端启动

```bash
cd backend
npm install
```

创建 `.env`：

```bash
cp .env.example .env
```

开发环境（SQLite）初始化：

```bash
npm run prisma:generate
npm run db:push
npm run dev
```

默认地址：`http://localhost:3000`

### 生产切 PostgreSQL

1. 设置 `DATABASE_URL` 为 PostgreSQL 连接串
2. 使用 PostgreSQL schema 推送：

```bash
npm run db:push:pg
```

## 前端启动

```bash
cd frontend
npm install
npm run dev:h5
```

默认会请求：`http://localhost:3000/api`
如需修改，编辑文件：
- `frontend/src/utils/request.js`

## API 摘要

- `POST /api/users/init` 进入页面自动创建用户
- `PUT /api/users/:userId/profile` 保存用户资料
- `GET /api/users/:userId` 查询用户
- `POST /api/chat/recommendation` 主动推荐
- `POST /api/chat/message` 发送聊天消息
