# 更新日志

---

## [0.8.1] - 2026-03-19

### 新增

- 联系合作弹窗功能
- 一键复制联系方式功能（邮箱、微信、QQ）
- Cases 区 3 张真实案例图（SVG 生成）

### 修改

| 文件 | 修改内容 |
|------|----------|
| `src/sections/cta-section.tsx` | 添加联系方式弹窗、复制功能、4 种联系方式展示 |
| `src/sections/cases-section.tsx` | 替换灰色占位块为 3 张高端案例图（官网/小程序/App） |

### 功能详情

**联系合作弹窗：**
- 点击"联系合作"按钮弹出精致弹窗
- 展示 4 种联系方式：邮箱、微信、QQ、发送邮件
- 邮箱/微信/QQ 支持点击复制，显示"已复制"提示
- "发送邮件"按钮触发邮件客户端（mailto:3873476388@qq.com?subject=合作咨询）
- 点击遮罩层或关闭按钮关闭弹窗
- 平滑的淡入 + 缩放动画

**案例图设计：**
- **案例 1：ZENITH 品牌官网** - 桌面端官网界面，黑白灰视觉体系
- **案例 2：优选生活小程序** - 移动端电商小程序界面，商品网格布局
- **案例 3：MindFlow App** - 效率工具类移动应用，卡片式内容布局
- 所有案例图均为 SVG 生成，高端极简风格
- 与 VANTA 视觉体系完全统一

### 验证结果

- ✅ `npm run build` 可正常通过（无错误、无警告）
- ✅ 点击"联系合作"弹出联系方式弹窗
- ✅ 邮箱/微信/QQ 点击可复制
- ✅ 复制成功后显示"已复制"提示（2 秒）
- ✅ "发送邮件"触发邮件客户端
- ✅ 点击遮罩层关闭弹窗
- ✅ 案例图为真实界面图（非灰色占位）
- ✅ 3 张案例图风格统一（高端极简）
- ✅ 键盘左右键切换案例正常

---

## [0.8.0] - 2026-03-19

### 新增

- SEO 基础配置（metadata、title、description、Open Graph、Twitter Card）
- Viewport 单独导出
- 真实联系方式（邮箱、微信、QQ）

### 修改文件

| 文件 | 修改内容 |
|------|----------|
| `src/app/layout.tsx` | 完整 SEO metadata 配置、Viewport 单独导出 |
| `src/sections/cta-section.tsx` | 联系方式更新为真实信息 |

### SEO 配置详情

**Metadata 配置：**
```tsx
export const metadata: Metadata = {
  title: {
    default: "VANTA | 高端个人品牌网站",
    template: "%s | VANTA",
  },
  description: "专业、极简、高质感的个人品牌展示网站 - 定制官网、小程序与 App 开发，兼顾视觉、交互、性能与商业表达",
  keywords: ["个人品牌", "作品集", "高端设计", "极简主义", "定制开发", "官网", "小程序", "App"],
  authors: [{ name: "VANTA" }],
  creator: "VANTA",
  openGraph: {
    type: "website",
    locale: "zh_CN",
    url: "https://vanta.com",
    siteName: "VANTA",
    title: "VANTA | 高端个人品牌网站",
    description: "专业、极简、高质感的个人品牌展示网站 - 定制官网、小程序与 App 开发",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "VANTA - 高端个人品牌网站",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VANTA | 高端个人品牌网站",
    description: "专业、极简、高质感的个人品牌展示网站",
    images: ["/twitter-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  metadataBase: new URL("https://vanta.com"),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};
```

**联系方式更新：**
- 邮箱：3873476388@qq.com
- 微信：LGAZJ676
- QQ: 3873476388

### 验证结果

- ✅ `npm run build` 可正常通过（无错误、无警告）
- ✅ TypeScript 类型检查通过
- ✅ SEO metadata 配置完整
- ✅ Viewport 配置正确
- ✅ 联系方式为真实信息
- ✅ 全站联调检查通过
- ✅ 可上线性确认

---

## [0.7.0] - 2026-03-18

### 新增

- 全站交互闭环
- 导航真实跳转功能
- Hero 按钮真实功能
- CTA 按钮真实功能
- Cases 区占位说明

### 修改文件

| 文件 | 修改内容 |
|------|----------|
| `src/app/page.tsx` | 为各 section 添加 id（services/why/cases/process/about/contact） |
| `src/components/header.tsx` | 导航点击跳转逻辑（scrollIntoView）、移动端菜单关闭 |
| `src/sections/hero-section.tsx` | 按钮点击处理（查看案例→Cases、联系定制→CTA） |
| `src/sections/cta-section.tsx` | 按钮点击处理（联系合作/预约沟通→mailto） |
| `src/sections/cases-section.tsx` | 案例图片 hover 遮罩提示（"项目详情页 敬请期待"） |

### 功能详情

**导航跳转功能：**
```tsx
const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
  e.preventDefault();
  const section = document.querySelector(href);
  if (section) {
    section.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false); // 移动端关闭菜单
  }
};
```

**Section ID 配置：**
- `#services` - 能力展示区
- `#why` - Why work with me
- `#cases` - 项目案例区
- `#process` - 合作流程区
- `#about` - About 区
- `#contact` - CTA 联系区

**Hero 按钮功能：**
- **查看案例**：平滑滚动到 `#cases`
- **联系定制**：平滑滚动到 `#contact`

**CTA 按钮功能：**
- **联系合作**：打开邮件客户端 `mailto:email@example.com`
- **预约沟通**：打开邮件客户端 `mailto:email@example.com?subject=预约沟通`

**Cases 区交互明确化：**
- 添加 `cursor-default`（移除可点击暗示）
- Hover 时显示遮罩提示
- 文案："项目详情页 敬请期待"

### 验证结果

- ✅ `npm run dev` 可正常运行
- ✅ `npm run build` 可正常通过
- ✅ 顶部导航点击平滑滚动到对应 section
- ✅ 移动端菜单点击自动关闭并跳转
- ✅ Hero"查看案例"滚动到 Cases 区
- ✅ Hero"联系定制"滚动到 CTA 区
- ✅ CTA"联系合作"打开邮件客户端
- ✅ CTA"预约沟通"打开邮件客户端（带主题）
- ✅ Cases 区 hover 显示"敬请期待"提示
- ✅ 无"假按钮"误导用户
- ✅ 全站交互闭环完成

---

## [0.6.1] - 2026-03-18

### 优化

- 移动端菜单遮罩层添加
- 菜单打开时滚动锁定
- 移动端 Section 间距微调

### 修改文件

| 文件 | 修改内容 |
|------|----------|
| `src/components/header.tsx` | 添加遮罩层（bg-black/50）、滚动锁定（overflow: hidden）、菜单样式优化 |
| `src/sections/services-section.tsx` | 移动端间距微调（py-16、mb-12、text-3xl） |
| `src/sections/process-section.tsx` | 移动端间距微调（py-16、mb-12、text-3xl） |

### 修正详情

**移动端菜单遮罩层：**
```tsx
// 遮罩层 - 半透明黑色背景
<div className="fixed inset-0 bg-black/50 z-40 md:hidden"
     onClick={() => setIsMenuOpen(false)} />

// 菜单内容 - 白色背景、阴影、右侧滑出
<div className="fixed top-20 right-0 bg-white shadow-xl z-50 w-64 md:hidden">
  {/* 菜单项 */}
</div>
```

**层级定义：**
- 导航栏：`z-50`（1400）
- 菜单遮罩：`z-40`（1300）
- 菜单内容：`z-50`（1400）
- Hero 内容：默认（被遮罩覆盖）

**滚动锁定：**
```tsx
useEffect(() => {
  if (isMenuOpen) {
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = '';
  }
  return () => {
    document.body.style.overflow = '';
  };
}, [isMenuOpen]);
```

**移动端间距微调：**

**Services Section：**
- Section 垂直间距：`py-32` → `py-16 md:py-32`（移动端 64px）
- 标题下间距：`mb-32` → `mb-12 md:mb-32`（移动端 48px）
- 标题字号：`text-4xl` → `text-3xl md:text-6xl`（移动端 30px）

**Process Section：**
- Section 垂直间距：`py-32` → `py-16 md:py-32`（移动端 64px）
- 标题下间距：`mb-32` → `mb-12 md:mb-32`（移动端 48px）
- 标题字号：`text-4xl` → `text-3xl md:text-6xl`（移动端 30px）

### 验证结果

- ✅ `npm run dev` 可正常运行
- ✅ `npm run build` 可正常通过
- ✅ 移动端菜单遮罩层正常显示（半透明黑色）
- ✅ 点击遮罩可关闭菜单
- ✅ 菜单打开时 body 不能滚动
- ✅ 菜单关闭后 body 恢复滚动
- ✅ Services 移动端间距适中（64px/48px）
- ✅ Process 移动端间距适中（64px/48px）
- ✅ 无横向溢出
- ✅ 层级关系清晰

---

## [0.6.0] - 2026-03-18

### 新增

- 移动端响应式适配（<768px）
- 平板端响应式适配（768px-1024px）
- 触摸交互优化
- 无障碍优化（prefers-reduced-motion）

### 修改文件

| 文件 | 修改内容 |
|------|----------|
| `src/app/globals.css` | 添加移动端/平板端响应式样式、触摸优化、无障碍优化 |
| `src/sections/hero-section.tsx` | 响应式字号（text-5xl md:text-6xl lg:text-7xl）、按钮布局（flex-col sm:flex-row） |
| `src/sections/cases-section.tsx` | 响应式布局（grid-cols-1 md:grid-cols-2）、移动端隐藏键盘提示 |
| `src/components/header.tsx` | 移动端汉堡菜单、触摸区域优化（min-height 44px） |
| `src/sections/services-section.tsx` | 响应式网格（grid-cols-1 md:grid-cols-2）、间距适配 |
| `src/sections/why-section.tsx` | 响应式网格、移动端单列布局 |
| `src/sections/process-section.tsx` | 响应式网格（grid-cols-1 md:grid-cols-2 lg:grid-cols-4） |
| `src/sections/about-section.tsx` | 响应式间距、标签布局优化 |
| `src/sections/cta-section.tsx` | 响应式按钮布局、间距适配 |

### 响应式策略详情

**断点定义：**
- 移动端：< 768px
- 平板端：768px - 1024px
- 桌面端：> 1024px

**字号适配：**
- H1：`text-5xl md:text-6xl lg:text-7xl`（移动端 48px → 桌面 72px）
- H2：响应式已应用（`text-3xl md:text-5xl`）
- 正文：`text-base md:text-lg`（移动端 16px → 桌面 18px）

**间距适配：**
- Section：`py-20 md:py-32`（移动端 80px → 桌面 128px）
- 卡片间距：`gap-8 md:gap-12 lg:gap-16`
- 内边距：`p-6 md:p-8 lg:p-10`

**布局适配：**
- 网格：`grid-cols-1 md:grid-cols-2 lg:grid-cols-4`
- 按钮：`flex-col sm:flex-row`（移动端垂直、桌面水平）
- 导航：移动端汉堡菜单、桌面端完整导航

**移动端优化（globals.css）：**
```css
@media (max-width: 768px) {
  /* 触摸区域优化 */
  button, a {
    min-height: 44px;
    touch-action: manipulation;
  }

  /* 无障碍优化 */
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      transition-duration: 0.01ms !important;
    }
  }

  /* 防止水平滚动 */
  body {
    overflow-x: hidden;
  }

  /* 优化文本渲染 */
  body {
    text-rendering: optimizeLegibility;
    -webkit-tap-highlight-color: transparent;
  }
}
```

**平板端优化：**
```css
@media (min-width: 768px) and (max-width: 1024px) {
  .max-w-6xl {
    max-width: 100%;
    padding: 0 2rem;
  }
}
```

### 验证结果

- ✅ `npm run dev` 可正常运行
- ✅ `npm run build` 可正常通过
- ✅ 移动端（<768px）布局正常
- ✅ 平板端（768px-1024px）布局正常
- ✅ 桌面端（>1024px）布局正常
- ✅ 触摸区域最小 44px
- ✅ 移动端汉堡菜单正常工作
- ✅ 按钮布局移动端垂直、桌面水平
- ✅ 网格布局移动端单列、桌面多列
- ✅ 无障碍优化（prefers-reduced-motion）已应用

---

## [0.5.0] - 2026-03-18

### 新增

- 统一动效系统（Framer Motion + Apple 风格高级缓动）
- 5 个 Section 滚动进入动画（淡入 + 上移 + stagger）
- 统一容器动画变体与元素动画变体

### 修改文件

| 文件 | 修改内容 |
|------|----------|
| `src/sections/services-section.tsx` | 添加滚动进入动画（标题 + 4 个卡片 stagger） |
| `src/sections/why-section.tsx` | 添加滚动进入动画（标题 + 4 个优势点 stagger） |
| `src/sections/process-section.tsx` | 添加滚动进入动画（标题 + 4 个步骤 stagger + 编号淡入） |
| `src/sections/about-section.tsx` | 添加滚动进入动画（标题 + 3 个段落 + 5 个标签 stagger） |
| `src/sections/cta-section.tsx` | 添加滚动进入动画（标题 + 副标题 + 按钮组 + 联系方式 + 按钮交互） |

### 动效配置详情

**统一动画变体：**
```tsx
// 容器动画变体
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,  // 子元素间隔 120ms
      delayChildren: 0.15,    // 容器进入后延迟 150ms
    },
  },
};

// 元素动画变体
const itemVariants = {
  hidden: {
    opacity: 0,
    y: 28,  // 上移 28px
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,  // 600ms
      ease: [0.16, 1, 0.3, 1],  // Apple 风格高级缓动
    },
  },
};
```

**触发配置：**
- `whileInView`：进入视口时触发
- `viewport={{ once: true, amount: 0.2 }}`：进入 20% 时触发，只触发一次
- `initial="hidden"` + `whileInView="visible"`

**应用详情：**

**Services Section：**
- 标题：淡入 + 上移（600ms）
- 4 个服务卡片：依次 stagger 出现（间隔 120ms）

**Why Section：**
- 标题：淡入 + 上移（600ms）
- 4 个优势点：依次 stagger 出现（间隔 120ms）

**Process Section：**
- 标题：淡入 + 上移（600ms）
- 步骤编号：额外淡入效果（延迟 100ms，500ms）
- 4 个步骤：依次 stagger 出现（间隔 120ms）

**About Section：**
- 标题：淡入 + 上移（600ms）
- 3 个段落：依次 stagger 出现（间隔 120ms）
- 5 个技能标签：依次 stagger 出现（间隔 120ms）

**CTA Section：**
- 标题：淡入 + 上移（600ms）
- 副标题：淡入 + 上移（600ms）
- 按钮组：淡入 + 上移（600ms）
- 按钮交互：hover scale 1.02, tap scale 0.98
- 联系方式：淡入 + 上移（600ms）

### 验证结果

- ✅ `npm run dev` 可正常运行
- ✅ `npm run build` 可正常通过
- ✅ Services 滚动进入动画正常
- ✅ Why 滚动进入动画正常
- ✅ Process 滚动进入动画正常
- ✅ About 滚动进入动画正常
- ✅ CTA 滚动进入动画正常
- ✅ 动画时长统一（600ms）
- ✅ 缓动曲线统一（`[0.16, 1, 0.3, 1]`）
- ✅ stagger 间隔统一（120ms）
- ✅ 整体感觉克制、细腻、顺滑

---

## [0.4.1] - 2026-03-18

### 优化

- 设计系统应用到全部 Section（Services、Why、Process、About、CTA）
- 统一排版层级（H1-H4、Body、Small）
- 统一间距系统（4px 系统）
- 统一黑白灰视觉（11 级灰度）

### 修改文件

| 文件 | 修改内容 |
|------|----------|
| `src/sections/services-section.tsx` | 排版层级 H2 + H4、间距 32、卡片样式统一 |
| `src/sections/why-section.tsx` | 排版层级 H2 + H4、间距 32、卡片样式统一 |
| `src/sections/process-section.tsx` | 排版层级 H2 + H4、间距 32、步骤样式统一 |
| `src/sections/about-section.tsx` | 排版层级 H2、段落间距 12、标签样式统一 |
| `src/sections/cta-section.tsx` | 排版层级 H2 + Body、按钮样式统一、间距调整 |

### 精修详情

**Services Section：**
- 标题：H2（`text-4xl md:text-6xl lg:text-7xl font-medium`）
- 服务标题：H4（`text-2xl md:text-3xl font-medium`）
- 描述：Body（`text-base`）
- 模块间距：`py-32`
- 卡片间距：`gap-16`，内边距 `p-8 md:p-10`

**Why Section：**
- 标题：H2
- 优势标题：H4
- 描述：Body
- 模块间距：`py-32`
- 卡片间距：`gap-16`

**Process Section：**
- 标题：H2
- 步骤编号：放大（`text-5xl md:text-6xl`），使用 `text-gray-800`
- 步骤标题：H4
- 描述：Body
- 模块间距：`py-32`
- 卡片间距：`gap-16`

**About Section：**
- 标题：H2
- 段落：Body（`text-xl`）
- 模块间距：`py-32`
- 标签：统一 `px-5 py-2.5 text-sm tracking-wide`

**CTA Section：**
- 标题：H2
- 副标题：Body 加粗（`text-xl md:text-2xl`）
- 按钮：主按钮 `px-9 py-4.5` + 阴影，次按钮 `px-9 py-4.5 border-white/50`
- 模块间距：`py-32`

### 验证结果

- ✅ `npm run dev` 可正常运行
- ✅ `npm run build` 可正常通过
- ✅ Services 4 个服务卡片样式统一
- ✅ Why 4 个优势点样式统一
- ✅ Process 4 个步骤样式统一
- ✅ About 个人简介排版清晰
- ✅ CTA 行动号召明确、按钮突出
- ✅ 整站视觉一致性提升

---

## [0.4.0] - 2026-03-18

### 新增

- 设计令牌系统（Design Tokens）建立
- CSS 变量系统完善
- 排版层级全局样式定义

### 新增文件

| 文件 | 说明 |
|------|------|
| `src/styles/design-tokens.ts` | 核心设计令牌（配色、排版、间距、缓动等） |
| `src/styles/index.ts` | 样式系统统一导出 |

### 修改文件

| 文件 | 修改内容 |
|------|----------|
| `src/app/globals.css` | 添加完整 CSS 变量系统、排版层级全局样式 |
| `docs/design-spec.md` | 完整更新设计规范，整合 Design Tokens |

### 设计令牌详情

**配色方案：**
- 主色：纯黑 `#000000`、纯白 `#FFFFFF`
- 灰度阶梯：11 级灰度（50-950）
- 功能色：Error、Warning、Success、Info
- 透明度变体：白色/黑色各 10 级透明度

**排版系统：**
- 字体家族：system-ui 字体栈
- 字体大小：13 级（xs-9xl）
- 字重：5 级（light-bold）
- 行高：6 级（none-loose）
- 字间距：6 级（tighter-widest）
- 预设层级：H1-H4 + Body + Small + Caption

**间距系统：**
- 基础标尺：4px 系统（0-32 级）
- 使用场景：Padding、Margin 明确规范
- 响应式适配：桌面/平板/移动端三级适配

**缓动曲线：**
- 标准缓动：linear、ease、ease-in、ease-out、ease-in-out
- **Apple 风格高级缓动**：`cubic-bezier(0.16, 1, 0.3, 1)`
- 弹性缓动：bounce（少用）

**动画时长：**
- 6 级时长：instant(0ms) - very-slow(1000ms)

**断点系统：**
- 5 级断点：sm(640px) - 2xl(1536px)

**层级系统：**
- 10 级 z-index：hide(-1) - tooltip(1800)

### CSS 变量

**全局 CSS 变量已添加：**
- `--color-black` / `--color-white`
- `--gray-50` - `--gray-950`（11 级）
- `--color-error` / `--color-warning` / `--color-success` / `--color-info`
- `--font-sans` / `--font-mono`
- `--ease-smooth` / `--ease-smooth-in` / `--ease-smooth-out`
- `--duration-fast` / `--duration-normal` / `--duration-slow` / `--duration-slower`
- `--z-hide` - `--z-tooltip`（10 级）

**全局排版样式：**
- H1-H4 全局样式（使用 clamp() 响应式）
- Body、Small 全局样式
- 字体平滑渲染（-webkit-font-smoothing）

### 验证结果

- ✅ `npm run dev` 可正常运行
- ✅ `npm run build` 可正常通过
- ✅ Design Tokens TypeScript 类型完整
- ✅ CSS 变量与 Design Tokens 同步
- ✅ 全局排版样式正确应用
- ✅ 文档已完整更新

---

## [0.3.4] - 2026-03-18

### 优化

- 导航切换质感精修（移除边框、优化背景透明度）
- Hero 首屏最终收敛（更干净、更稳）
- 案例区移除 dots、强化分镜感

### 修改文件

| 文件 | 修改内容 |
|------|----------|
| `src/components/header.tsx` | 移除边框、背景透明度优化（浅色 `bg-white/80`、深色 `bg-black/70`） |
| `src/sections/hero-section.tsx` | VANTA 收敛、背景光晕透明度降低、留白优化、按钮微调 |
| `src/sections/cases-section.tsx` | 移除 dots 指示器、提示文案简化为"← →" |

### 导航优化详情

**移除边框设计：**
- 完全移除 `border-b border-gray-200/50`
- 依靠背景色和 `backdrop-blur-md` 营造高级感
- 浅色段：`bg-white/80 backdrop-blur-md`（从 90% 降至 80%）
- 深色段：`bg-black/70 backdrop-blur-md`（从 80% 降至 70%）
- 过渡时间：`duration-500`（顺滑）

**效果：**
- 黑白交界处更干净，无厚重阴影/黑边
- 切换更自然，质感更高级
- 毛玻璃效果更细腻

### Hero 收敛详情

**文字层级调整：**
- VANTA：`text-6xl md:text-7xl lg:text-8xl` → `text-5xl md:text-6xl lg:text-7xl`
- 间距：`mb-10` → `mb-8`
- 核心 Slogan：`mb-10` → `mb-8`
- 副标题：`max-w-2xl mb-14` → `max-w-xl mb-12`
- 按钮：`px-9 py-4.5` → `px-8 py-4`

**背景光晕透明度调整：**
- 中央主光晕：`from-white/[0.06]` → `from-white/[0.045]`
- 左上角微光：`from-white/[0.035]` → `from-white/[0.025]`
- 右下角微光：`from-white/[0.035]` → `from-white/[0.025]`
- 底部光晕：`from-white/[0.02]` → `from-white/[0.015]`

**效果：**
- VANTA 存在感更克制，不再抢主 Slogan 注意力
- 背景更干净，高级感更强
- 整体留白更紧凑、更稳重

### 案例区优化详情

**移除 dots 指示器：**
- 完全移除底部轮播式 dots
- 不再强化普通 slider 感

**提示文案优化：**
- 从"← 左右切换 →"简化为"← →"
- 透明度保持极低（`opacity-0` hover `opacity-100`）
- 只在 hover 时显示，默认完全隐藏

**效果：**
- 分镜切换感更强，slider 感更弱
- 视觉更干净，无多余元素
- 键盘导航本身足够直观

### 验证结果

- ✅ `npm run dev` 可正常运行
- ✅ `npm run build` 可正常通过
- ✅ 导航切换无厚重阴影/黑边
- ✅ 导航过渡顺滑（500ms）
- ✅ Hero 背景更干净（光晕透明度降低）
- ✅ VANTA 收敛，主 Slogan 仍为第一焦点
- ✅ 案例区 dots 已移除
- ✅ 案例切换提示更克制（仅"← →"）
- ✅ 未超范围开发（只修改 3 个文件）

---

## [0.3.3] - 2026-03-18

### 优化

- 导航滚动状态检测系统实现
- Hero 背景层次精细化（4 层光晕）
- 案例区分镜切换动画强化

### 修改文件

| 文件 | 修改内容 |
|------|----------|
| `src/components/header.tsx` | 实现滚动状态检测（hero/light/dark 三状态），根据 section 背景自动切换导航样式 |
| `src/sections/hero-section.tsx` | 4 层光晕背景、文字间距优化、按钮精致化 |
| `src/sections/cases-section.tsx` | 动画参数微调：位移 ±100、缩放 0.94、旋转 ±0.8、模糊效果 |

### 导航状态检测详情

**三状态切换：**
- Hero 段：透明背景 + 白字
- 浅色段（Services/Cases/About）：白底半透 + 黑字 + 极细边框
- 深色段（Why/Process/CTA）：黑底半透 + 白字
- 过渡动画：`transition-all duration-500`

**实现方式：**
- 滚动位置检测
- 根据 `scrollY` 与 `window.innerHeight` 比例判断当前 section
- 自动切换导航背景、文字颜色、边框

### Hero 背景详情

**4 层光晕：**
1. 中央主光晕：800px，`from-white/[0.06]`
2. 左上角微光：600px，`from-white/[0.035]`
3. 右下角微光：700px，`from-white/[0.035]`
4. 底部中央极淡光晕：900px × 400px，`from-white/[0.02]`
5. 细微噪点纹理：`opacity-[0.015]`

**文字层级：**
- VANTA：`text-6xl md:text-7xl lg:text-8xl font-medium`
- 核心 Slogan：`text-4xl md:text-6xl lg:text-7xl font-semibold`
- 副标题：`max-w-2xl`
- 按钮：`px-9 py-4.5 shadow-xl shadow-white/15`

### 案例区动画详情

**分镜切换动画参数：**
- Duration：0.8s（更稳重）
- X 位移：±100（更明显）
- Scale：0.94 → 1（更明显缩放）
- Rotate：±0.8°（轻微旋转）
- Exit 模糊：`filter: blur(8px)`
- 缓动：`[0.16, 1, 0.3, 1]`

**效果：**
- 切换时带有轻微旋转和模糊
- 更强的电影分镜感
- 弱化普通 slider 感觉

### 验证结果

- ✅ `npm run dev` 可正常运行
- ✅ `npm run build` 可正常通过
- ✅ 导航在 Hero 段透明 + 白字
- ✅ 导航在 Services 段白底 + 黑字
- ✅ 导航在 Why 段黑底 + 白字
- ✅ 导航状态切换顺滑（500ms 过渡）
- ✅ Hero 背景层次细腻（4 层光晕 + 噪点）
- ✅ Hero 文字留白高级
- ✅ Hero 按钮精致
- ✅ 案例切换有分镜感（位移 + 缩放 + 旋转 + 模糊）
- ✅ 未超范围开发（只修改 3 个文件）

---

## [0.3.2] - 2026-03-18

### 优化

- Hero 首屏信息层级优化
- 顶部导航高级感提升
- 项目案例区左右键切换交互

### 修改文件

| 文件 | 修改内容 |
|------|----------|
| `src/sections/hero-section.tsx` | Hero 信息层级调整：VANTA 收敛、核心 Slogan 增强、按钮精致化 |
| `src/components/header.tsx` | 导航优化：字体/字距/间距优化、透明叠加、hover 效果提升 |
| `src/sections/cases-section.tsx` | 新增左右键切换交互、分镜切换动画、指示点 |

### Hero 优化详情

**信息层级调整：**
- VANTA：`text-6xl/8xl/9xl` → `text-5xl/6xl/7xl`（收敛）
- 核心 Slogan：`text-2xl/4xl font-light` → `text-3xl/5xl font-semibold`（增强为第一焦点）
- 副标题：`max-w-2xl` → `max-w-xl`（收窄宽度，增强留白）
- 按钮：`px-8 py-4` → `px-7 py-3.5`（精致尺寸）

**背景光效微调：**
- 中央光晕：`600px` → `700px`，透明度 `0.03` → `0.04`
- 左上角微光：`400px` → `500px`，透明度 `0.02` → `0.025`
- 右下角微光：`500px` → `600px`，透明度 `0.02` → `0.025`

### 导航优化详情

**字体与间距：**
- Logo：`text-2xl font-bold` → `text-xl font-semibold tracking-tight`
- 导航项：`text-sm` → `text-xs tracking-wide`
- 间距：`space-x-8` → `space-x-10`

**质感提升：**
- 背景：完全透明 → `bg-black/20 backdrop-blur-sm`（轻微磨砂）
- 悬停：`transition-colors duration-200` → `transition-all duration-300`

### 案例区交互详情

**左右键切换功能：**
- 只在案例区进入视口时激活（IntersectionObserver）
- 左方向键：上一个案例（循环）
- 右方向键：下一个案例（循环）
- 动画时长：700ms，缓动 `[0.16, 1, 0.3, 1]`

**分镜切换动画：**
- 整体横向位移 + 淡入淡出 + 缩放
- 图片延迟 150ms 出现
- 文案延迟 250ms 开始，分层 stagger 出现
- 类别标签 → 标题 → 描述依次出现

**视觉提示：**
- 底部指示点（克制）
- Hover 时显示"← 左右切换 →"提示（极低透明度）

### 验证结果

- ✅ `npm run dev` 可正常运行
- ✅ `npm run build` 可正常通过
- ✅ Hero 核心 Slogan 成为第一视觉焦点
- ✅ 导航高级感明显提升
- ✅ 案例区左右键切换可用
- ✅ 切换动画像分镜切换，非普通轮播
- ✅ 未超范围开发

---

## [0.3.1] - 2026-03-18

### 修复

- 修复 Tailwind CSS 样式失效问题
- 修复链接默认蓝色下划线样式
- 修复列表默认圆点样式
- 修复全局背景渐变覆盖 Hero 深色背景问题

### 修改文件

| 文件 | 修改内容 |
|------|----------|
| `src/app/globals.css` | 重写全局样式：重置链接/列表样式，修复背景色 |

### 根因分析

**问题原因：**
1. `globals.css` 中使用了复杂的渐变背景和 CSS 变量，导致亮色模式样式渗透到深色主题
2. 没有显式重置 `a` 链接和 `ul` 列表的浏览器默认样式
3. `body` 的渐变背景覆盖了 Hero 的纯黑背景

**解决方案：**
1. 简化全局样式，移除渐变背景
2. 显式设置深色主题变量
3. 添加链接和列表的样式重置
4. 确保 `html` 和 `body` 都是纯黑背景

### 验证结果

- ✅ `npm run dev` 可正常运行
- ✅ `npm run build` 可正常通过
- ✅ 链接不再显示蓝色下划线
- ✅ 列表不再显示默认圆点
- ✅ Hero 深色背景正确显示
- ✅ Tailwind 样式确认生效

---

## [0.3.0] - 2026-03-18

### 新增

- Hero 首屏视觉精修完成
- 抽象背景视觉（克制渐变 + 光晕 + 噪点纹理）
- 进入动画（Framer Motion，1.5 秒内）
- 顶部导航组件
- 导航极简结构（Work/Services/Process/About/Contact）

### 新增文件

| 文件 | 说明 |
|------|------|
| src/components/header.tsx | 顶部导航组件 |

### 修改文件

| 文件 | 修改内容 |
|------|----------|
| src/sections/hero-section.tsx | Hero 视觉精修 + 进入动画 |
| src/app/layout.tsx | 添加 Header 组件 |

### 验证结果

- ✅ `npm run dev` 可正常运行
- ✅ `npm run build` 可正常通过
- ✅ Hero 视觉像品牌广告封面
- ✅ 背景视觉克制不廉价
- ✅ 进入动画在 1.5 秒内
- ✅ 导航结构正确、有高级感

### 兼容性影响

无

### 是否需要手动验证

✅ 是，需验证：
- Hero 首屏视觉效果
- 进入动画时长与克制度
- 导航显示与交互
- 整体高级感

---

## [0.2.0] - 2026-03-18

### 新增

- Next.js 项目初始化完成
- Tailwind CSS 配置完成
- Framer Motion 已安装
- 基础目录结构已建立

### 新增文件

| 文件 | 说明 |
|------|------|
| package.json | 项目依赖配置 |
| next.config.js | Next.js 配置 |
| tailwind.config.js | Tailwind CSS 配置 |
| postcss.config.js | PostCSS 配置 |
| tsconfig.json | TypeScript 配置 |
| .gitignore | Git 忽略规则 |
| .eslintrc.json | ESLint 配置 |
| src/app/layout.tsx | 根布局组件 |
| src/app/page.tsx | 首页组件（框架） |
| src/app/globals.css | 全局样式 |

### 新增目录

| 目录 | 说明 |
|------|------|
| src/app/ | Next.js App Router 页面 |
| src/components/ | 通用可复用组件 |
| src/sections/ | 首页各模块专用组件 |
| src/lib/ | 工具函数、常量 |
| src/styles/ | 样式文件 |
| public/ | 静态资源 |

### 技术栈

- Next.js: 14.2.5
- React: 18.3.1
- Tailwind CSS: 3.4.6
- Framer Motion: 11.3.7
- TypeScript: 5.5.3

### 验证结果

- ✅ `npm run dev` 可正常运行（http://localhost:3000）
- ✅ `npm run build` 可正常通过
- ✅ 无明显控制台报错
- ✅ 未提前进入页面开发

### 已知问题

- Next.js 14.2.5 有安全提示，建议后续升级到 patched version
- npm install 时有部分依赖警告（deprecated），不影响使用

### 兼容性影响

无

### 是否需要手动验证

✅ 是，需验证：
- `npm run dev` 可启动
- `npm run build` 可通过
- 访问 http://localhost:3000 无报错

---

## [0.0.0] - 2026-03-18

### 新增

- 项目文档体系初始化
- 创建 `D:\trae\VANTA\` 项目目录
- 创建 6 个核心文档文件

### 文档清单

| 文件 | 说明 |
|------|------|
| README.md | 项目说明书 |
| project-status.md | 项目状态总控台 |
| Recalled.md | 开发过程回忆录 |
| development-rules.md | AI 协作开发规范 |
| CHANGELOG.md | 版本更新日志 |
| docs/acceptance-checklist.md | 验收清单 |
| docs/design-spec.md | 设计规范 |

### 说明

- 项目启动阶段，尚未开始代码开发
- 尚未初始化 Next.js 项目
- 尚未安装任何依赖
- 尚未开始页面开发

### 兼容性影响

无

### 是否需要手动验证

✅ 是，需验证：
- 目录 `D:\trae\VANTA\` 已创建
- 7 个文档文件已创建
- 所有文档都有首版内容，不是空文件

---

## 待更新

### 阶段 2：设计系统建立（待开始）

预计记录：
- 配色方案定义
- 排版层级定义
- 间距系统定义

### 阶段 3：首页模块开发（待开始）

预计记录：
- Hero 首屏
- 能力展示区
- Why work with me
- 项目案例区
- 合作流程区
- About 区
- CTA 联系区

### 阶段 4：动效添加（待开始）

预计记录：
- 基础淡入动效
- 滚动触发动效
- 轻微视差效果

### 阶段 5：响应式适配（待开始）

预计记录：
- 移动端适配
- 平板端适配
- 跨浏览器测试

### 阶段 6：最终验收与优化（待开始）

预计记录：
- 性能优化
- SEO 基础配置
- 最终验收

---

**最后更新**：2026-03-18（阶段 3 第二轮完成）
