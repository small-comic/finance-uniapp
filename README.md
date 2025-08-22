# Finance UniApp

基于 Vue 3 + TypeScript + UniApp 的跨平台金融应用

## 项目介绍

finance-uniapp 是一个现代化的跨平台金融类应用，旨在为用户提供统一的金融业务体验。支持多端部署，包括 H5、微信小程序、支付宝小程序等平台。

## 技术栈

- **前端框架**: Vue 3 + TypeScript
- **跨平台框架**: UniApp
- **UI 组件库**: uview-plus 3.5.5
- **构建工具**: Vite 5.2.8
- **样式处理**: Sass 1.62.1
- **国际化**: vue-i18n 9.1.9
- **时间处理**: dayjs 1.11.13

## 功能特性

- 🏠 首页展示核心金融产品和服务
- 🔐 登录与用户认证
- 👤 个人中心与账户管理
- 💳 信用服务（信用评估、信用报告）
- 💰 理财服务（基金、理财产品等）
- 💬 社交功能（社区、互动）

## 支持平台

- ✅ H5
- ✅ 微信小程序
- ✅ 支付宝小程序
- ✅ 京东小程序
- ✅ 快手小程序
- ✅ 飞书小程序
- ✅ QQ小程序
- ✅ 头条小程序
- ✅ HarmonyOS 小程序
- ✅ 小红书小程序
- ✅ 快应用

## 开发环境

### 环境要求

- Node.js 18+
- npm 或 yarn
- TypeScript 5.4.5+

### 安装依赖

```bash
npm install
```

### 开发运行

```bash
# H5 开发
npm run dev:h5

# 微信小程序开发
npm run dev:mp-weixin

# 其他平台开发
npm run dev:mp-[platform]
```

### 生产构建

```bash
# 构建 H5
npm run build:h5

# 构建微信小程序
npm run build:mp-weixin

# 构建其他平台
npm run build:mp-[platform]
```

## 项目结构

```
finance-uniapp/
├── src/
│   ├── api/           # 接口请求模块
│   ├── pages/         # 页面文件
│   ├── utils/         # 工具类
│   ├── App.vue        # 应用根组件
│   ├── main.ts        # 应用入口
│   ├── manifest.json  # 应用配置
│   ├── pages.json     # 页面配置
│   └── uni.scss       # 全局样式
├── package.json
└── vite.config.js
```

## 开发规范

- 使用 TypeScript 严格模式
- 遵循 Vue 3 Composition API 规范
- 组件使用 uview-plus UI 库
- 样式使用 SCSS 预处理器

## 许可证

MIT License

## 贡献

欢迎提交 Issue 和 Pull Request