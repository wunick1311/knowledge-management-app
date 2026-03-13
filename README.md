# 知识管理系统

> 基于 Thiago Forte PARA 方法的个人知识管理系统 Web 应用

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-14.1.0-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3.0-38bdf8)

## ✨ 功能特性

- 📝 **每日笔记系统** - 快速记录洞察、任务、重要信息
- ✅ **任务管理** - 基于艾森豪威尔矩阵的优先级管理
- 🎯 **项目跟踪** - 短期项目的可视化管理
- 📊 **领域管理** - 长期责任的持续跟踪
- 📚 **资源库** - 有价值资料的集中管理
- 🌙 **夜间回顾** - 自动整理和归档
- 🎨 **现代UI** - 基于 Tailwind CSS 的响应式设计
- 🌙 **暗色模式** - 支持深色主题

## 🚀 快速开始

### 本地开发

1. 克隆仓库:
```bash
git clone https://github.com/your-username/knowledge-management-app.git
cd knowledge-management-app
```

2. 安装依赖:
```bash
npm install
# 或
yarn install
# 或
pnpm install
```

3. 运行开发服务器:
```bash
npm run dev
# 或
yarn dev
# 或
pnpm dev
```

4. 在浏览器中打开 [http://localhost:3000](http://localhost:3000)

### 构建生产版本

```bash
npm run build
npm run start
```

## 📁 项目结构

```
knowledge-management-app/
├── app/
│   ├── globals.css          # 全局样式
│   ├── layout.tsx          # 根布局
│   └── page.tsx            # 主页面
├── .codebuddy/
│   └── knowledge-base/     # 知识库数据
├── public/                 # 静态资源
├── package.json           # 依赖配置
├── tsconfig.json          # TypeScript 配置
├── tailwind.config.ts     # Tailwind 配置
├── next.config.js         # Next.js 配置
└── README.md              # 项目说明
```

## 🎯 核心功能

### 1. 每日笔记

快速记录不同类型的信息:
- 💡 洞察 - 突发的想法和灵感
- ✅ 任务 - 需要完成的事项
- 📝 记录 - 重要的决策和信息
- 🔗 链接 - 有价值的资源链接

### 2. 任务管理

基于艾森豪威尔矩阵的四象限:
- 🔴 紧急重要 - 立即执行
- ⭐ 重要不紧急 - 计划安排
- ⏰ 紧急不重要 - 委派他人
- 📦 不紧急不重要 - 消除归档

### 3. PARA 方法

- **Projects** - 短期项目(有明确目标)
- **Areas** - 长期领域(持续维护)
- **Resources** - 有价值的资源
- **Archives** - 已完成归档

## 🛠️ 技术栈

- **框架**: Next.js 14.1.0 (App Router)
- **语言**: TypeScript 5.0
- **样式**: Tailwind CSS 3.3
- **图标**: Lucide React
- **日期处理**: date-fns

## 📖 使用说明

### 添加笔记

1. 导航到"每日笔记"标签
2. 在输入框中输入内容
3. 选择笔记类型(洞察/任务/记录/链接)
4. 点击对应按钮添加

### 管理任务

1. 导航到"任务管理"标签
2. 在输入框中输入任务名称
3. 点击"添加"按钮
4. 使用艾森豪威尔矩阵查看优先级
5. 点击复选框完成任务

### 浏览 PARA 结构

- **项目** - 查看所有进行中的项目
- **领域** - 查看需要持续维护的领域
- **资源** - 浏览有价值的资源库

## 🌐 部署

### Vercel 部署 (推荐)

1. 将代码推送到 GitHub
2. 在 [Vercel](https://vercel.com) 导入项目
3. Vercel 会自动检测 Next.js 并配置
4. 点击部署即可

### 其他平台

该项目使用静态导出,可部署到:
- Netlify
- GitHub Pages
- Cloudflare Pages
- 任何支持静态网站的主机

## 🤝 贡献

欢迎贡献代码、报告问题或提出建议!

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 📝 许可证

本项目基于 MIT 许可证开源 - 详见 [LICENSE](LICENSE) 文件

## 🙏 致谢

- [Thiago Forte](https://fortelabs.co/) - PARA 方法
- [Next.js](https://nextjs.org/) - React 框架
- [Tailwind CSS](https://tailwindcss.com/) - CSS 框架
- [Lucide](https://lucide.dev/) - 图标库

## 📧 联系方式

如有问题或建议,欢迎通过以下方式联系:

- GitHub Issues
- Email: your-email@example.com

---

**记住: 最好的知识管理系统是你真正会使用的系统!** 🚀
