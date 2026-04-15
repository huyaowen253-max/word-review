# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

基于 SRS（间隔重复系统）的高效背单词网站。核心功能包括词库管理和 SM-2 记忆算法驱动的复习调度。

Tech stack: Next.js 15 (App Router) + TypeScript + Tailwind CSS v4 + Shadcn UI + Prisma ORM

## Commands

```bash
npm run dev       # 启动开发服务器 (http://localhost:3000)
npm run build     # 生产构建
npm run lint      # ESLint 检查
npx prisma studio # 可视化数据库管理
npx prisma migrate dev --name <name>  # 创建并应用数据库迁移
npx prisma generate  # 重新生成 Prisma Client
```

## Architecture

```
src/
  app/          # Next.js App Router 页面和 API routes
  components/
    ui/         # Shadcn UI 基础组件 (button, card, input, tabs)
  lib/
    utils.ts    # cn() 工具函数 (clsx + tailwind-merge)
prisma/
  schema.prisma # 数据模型定义
```

### 待实现模块

- **词库管理**：单词 CRUD、词库分组、导入导出
- **SM-2 算法**：根据用户评分（0-5）计算下次复习时间，更新 easiness factor 和 interval
- **复习界面**：闪卡翻转、评分按钮、今日复习队列

### SM-2 算法要点

每个单词记录需存储：`repetitions`、`easiness`（初始 2.5）、`interval`（天数）、`nextReview`（日期）。评分 < 3 时重置 repetitions，评分 >= 3 时按公式更新 interval 和 easiness。

## Database

使用 Prisma，数据库连接配置在 `prisma.config.ts` 和 `.env`（`DATABASE_URL`）。
