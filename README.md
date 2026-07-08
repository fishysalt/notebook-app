
# Mini Notes with LLM Summary (Anna App)
## 项目概述
基于 Anna App 本地开发模型实现笔记CRUD + Executa Tool LLM 总结，严格遵循 Host API、stdio JSON-RPC、sampling 反向RPC规范。

## 项目结构
1. manifest.json：Anna App 顶层配置
2. frontend/：Vite+TS 前端工程
3. dist/：前端打包产物
4. executa/：跨平台 Executa Tool 源码 + mock 采样文件
5. scripts/：本地二进制打包脚本
6. .github/workflows/：CI 自动发布三平台二进制

## 前置依赖
- nodejs / pnpm
- go 1.22+
- anna-app CLI 本地开发工具

## 开发流程
### 1. 前端构建
```bash
cd frontend
pnpm install
pnpm run build
# 产物输出至根目录 dist/

