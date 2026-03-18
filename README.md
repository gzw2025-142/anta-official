# VANTA 官网

高端个人品牌型官网 | 独立开发者 / 定制开发服务

---

## 项目简介

VANTA 是一个高端个人品牌型官网，定位为**独立开发者/定制开发服务官网**。

这不是简历站，不是普通作品集，而是将"个人开发者能力"包装成"高端数字产品品牌"的品牌官网。

## 项目目标

1. **建立品牌感**：高级、专业、有设计感的第一印象
2. **说明服务内容**：快速传达提供网页开发、小程序开发、App 开发服务
3. **引导转化**：引导潜在客户主动联系合作

## 服务内容

- 网页开发
- 微信小程序开发
- App 开发
- 定制合作

## 技术栈

| 技术 | 用途 |
|------|------|
| Next.js | 前端框架 |
| React | UI 库 |
| Tailwind CSS | 样式框架 |
| Framer Motion | 动效库 |
| GSAP (按需) | 复杂滚动动效 |

## 启动方式

```bash
# 安装依赖
npm install

# 开发模式
npm run dev

# 构建生产版本
npm run build

# 预览生产版本
npm run start
```

## 项目结构

```
D:\trae\VANTA\
├── README.md                      # 项目说明
├── project-status.md              # 项目状态总控台
├── Recalled.md                    # 开发过程回忆录
├── development-rules.md           # AI 协作开发规范
├── CHANGELOG.md                   # 版本更新日志
├── docs/
│   ├── acceptance-checklist.md    # 验收清单
│   └── design-spec.md             # 设计规范
├── public/                        # 静态资源
├── src/
│   ├── app/                       # Next.js App Router 页面
│   │   ├── layout.tsx             # 根布局
│   │   ├── page.tsx               # 首页（框架）
│   │   └── globals.css            # 全局样式
│   ├── components/                # 通用可复用组件
│   ├── sections/                  # 首页各模块专用组件
│   ├── lib/                       # 工具函数、常量
│   └── styles/                    # 样式文件
├── package.json                   # 项目配置
├── next.config.js                 # Next.js 配置
├── tailwind.config.js             # Tailwind CSS 配置
├── postcss.config.js              # PostCSS 配置
├── tsconfig.json                  # TypeScript 配置
├── .gitignore                     # Git 忽略规则
└── .eslintrc.json                 # ESLint 配置
```

## 首页结构

| 序号 | 模块 | 说明 |
|------|------|------|
| 1 | Hero 首屏 | 品牌名 + 核心 Slogan + 深色背景 |
| 2 | 能力展示区 | 网页开发 / 小程序 / App 开发 |
| 3 | Why work with me | 核心优势与差异化价值 |
| 4 | 项目案例区 | 精选案例展示 |
| 5 | 合作流程区 | 清晰的合作步骤 |
| 6 | About 区 | 个人简介与理念 |
| 7 | CTA 联系区 | 行动号召与联系方式 |

## 开发约定

- 使用 TypeScript
- 组件命名使用 PascalCase
- 文件命名与组件名一致
- 使用函数式组件
- 样式优先使用 Tailwind 工具类

## 已知问题

- Next.js 14.2.5 有安全提示，建议后续升级到 patched version
- npm install 时有部分 deprecated 警告，不影响使用

## 后续计划

- [x] 阶段 0：项目初始化与文档体系
- [x] 阶段 1：项目骨架搭建
- [ ] 阶段 2：设计系统建立
- [ ] 阶段 3：首页模块开发（静态优先）
- [ ] 阶段 4：动效添加（克制原则）
- [ ] 阶段 5：响应式适配
- [ ] 阶段 6：最终验收与优化

---

**当前阶段**：阶段 1 完成 - 项目骨架搭建

**最后更新**：2026-03-18（阶段 1 完成）
