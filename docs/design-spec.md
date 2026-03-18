# 设计规范

---

## 品牌定位

| 字段 | 内容 |
|------|------|
| 品牌名 | VANTA |
| 定位 | 高端独立开发者/定制开发服务官网 |
| 网站类型 | 个人品牌型高端官网 |
| 核心表达 | 把想法，做成可上线的产品 |
| 目标受众 | 需要定制开发服务的潜在客户 |

---

## 风格关键词

- ✅ 高级极简
- ✅ 苹果式留白
- ✅ 黑白灰主导
- ✅ 克制
- ✅ 品牌官网感
- ✅ 数字产品发布页质感

- ❌ 非科技公司风
- ❌ 非廉价赛博风
- ❌ 非普通模板站
- ❌ 不复杂 3D
- ❌ 不过度炫技

---

## 配色方案

### 主色调（Design Tokens）

| 颜色 | 色值 | CSS 变量 | 用途 |
|------|------|----------|------|
| 纯黑 | `#000000` | `--color-black` | 深色背景、主文本 |
| 深灰 | `#0A0A0A` | `--gray-950` | 次级背景 |
| 深灰 | `#171717` | `--gray-900` | 卡片背景 |
| 中灰 | `#262626` | `--gray-800` | 深色区边框 |
| 中灰 | `#404040` | `--gray-700` | 边框、分隔线 |
| 浅灰 | `#A3A3A3` | `--gray-400` | 次要文本 |
| 浅灰 | `#D4D4D4` | `--gray-300` | 浅色区边框 |
| 纯白 | `#FFFFFF` | `--color-white` | 主文本、高亮 |

### 完整灰度阶梯

| 等级 | 色值 | CSS 变量 | 用途示例 |
|------|------|----------|----------|
| 50 | `#FAFAFA` | `--gray-50` | 浅色背景 |
| 100 | `#F5F5F5` | `--gray-100` | 浅色背景悬停 |
| 200 | `#E5E5E5` | `--gray-200` | 浅色区边框 |
| 300 | `#D4D4D4` | `--gray-300` | 浅色区边框 |
| 400 | `#A3A3A3` | `--gray-400` | 次要文本 |
| 500 | `#737373` | `--gray-500` | 禁用文本 |
| 600 | `#525252` | `--gray-600` | 浅色区次要文本 |
| 700 | `#404040` | `--gray-700` | 深色区边框 |
| 800 | `#262626` | `--gray-800` | 深色区卡片 |
| 900 | `#171717` | `--gray-900` | 深色区背景 |
| 950 | `#0A0A0A` | `--gray-950` | 深色区背景 |

### 功能色

| 颜色 | 色值 | CSS 变量 | 用途 |
|------|------|----------|------|
| Error | `#DC2626` | `--color-error` | 错误状态 |
| Warning | `#F59E0B` | `--color-warning` | 警告状态 |
| Success | `#10B981` | `--color-success` | 成功状态 |
| Info | `#3B82F6` | `--color-info` | 信息提示 |

### 透明度变体

**白色透明度：**
- `rgba(255,255,255,0.05)` - 极淡叠加
- `rgba(255,255,255,0.10)` - 淡叠加
- `rgba(255,255,255,0.15)` - 微光
- `rgba(255,255,255,0.20)` - 光晕
- `rgba(255,255,255,0.30)` - 边框
- `rgba(255,255,255,0.40)` - 强调边框
- `rgba(255,255,255,0.50)` - 半透明
- `rgba(255,255,255,0.80)` - 毛玻璃背景

**黑色透明度：**
- `rgba(0,0,0,0.70)` - 深色毛玻璃背景
- `rgba(0,0,0,0.80)` - 深色遮罩
- `rgba(0,0,0,0.90)` - 接近纯黑

### 点缀色（克制使用）

> **注意：** 当前极简风格下，点缀色暂时不使用，保持纯黑白灰。

### 使用原则

- 主色占比 ≥ 95%
- 功能色占比 ≤ 5%（仅在错误、成功等状态使用）
- 深色背景：`--color-black`、`--gray-950`、`--gray-900`
- 浅色背景：`--gray-50`、`--gray-100`
- 主文本：`--color-white`（深色区）、`--gray-900`（浅色区）
- 次要文本：`--gray-400`（深色区）、`--gray-600`（浅色区）

---

## 排版层级

### 字体家族（Design Tokens）

| 用途 | CSS 变量 | 字体栈 |
|------|----------|--------|
| 英文/系统 | `--font-sans` | `system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif` |
| 代码 | `--font-mono` | `ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace` |

### 字体大小

| 等级 | 值 | rem | CSS 类（Tailwind） |
|------|-----|-----|-------------------|
| xs | 12px | `0.75rem` | `text-xs` |
| sm | 14px | `0.875rem` | `text-sm` |
| base | 16px | `1rem` | `text-base` |
| lg | 18px | `1.125rem` | `text-lg` |
| xl | 20px | `1.25rem` | `text-xl` |
| 2xl | 24px | `1.5rem` | `text-2xl` |
| 3xl | 30px | `1.875rem` | `text-3xl` |
| 4xl | 36px | `2.25rem` | `text-4xl` |
| 5xl | 48px | `3rem` | `text-5xl` |
| 6xl | 60px | `3.75rem` | `text-6xl` |
| 7xl | 72px | `4.5rem` | `text-7xl` |
| 8xl | 96px | `6rem` | `text-8xl` |
| 9xl | 128px | `8rem` | `text-9xl` |

### 字重

| 等级 | 值 | CSS 类（Tailwind） | 用途 |
|------|-----|---------------------|------|
| light | 300 | `font-light` | 极少使用 |
| normal | 400 | `font-normal` | 正文 |
| medium | 500 | `font-medium` | 标题、强调 |
| semibold | 600 | `font-semibold` | 次级标题 |
| bold | 700 | `font-bold` | 主标题（少用） |

### 行高

| 等级 | 值 | CSS 类（Tailwind） | 用途 |
|------|-----|---------------------|------|
| none | 1 | `leading-none` | 紧凑标题 |
| tight | 1.25 | `leading-tight` | 标题 |
| snug | 1.375 | `leading-snug` | 副标题 |
| normal | 1.5 | `leading-normal` | 正文 |
| relaxed | 1.625 | `leading-relaxed` | 长文本 |
| loose | 2 | `leading-loose` | 极少使用 |

### 字间距

| 等级 | 值 | CSS 类（Tailwind） | 用途 |
|------|-----|---------------------|------|
| tighter | `-0.05em` | `tracking-tighter` | 超大标题 |
| tight | `-0.025em` | `tracking-tight` | 大标题 |
| normal | `0em` | `tracking-normal` | 正文 |
| wide | `0.025em` | `tracking-wide` | 小字大写 |
| wider | `0.05em` | `tracking-wider` | 标签 |
| widest | `0.1em` | `tracking-widest` | 特殊场景 |

### 预设层级（H1-H4 + 正文）

| 层级 | 字号（响应式） | 字重 | 行高 | 字间距 | 用途 |
|------|---------------|------|------|--------|------|
| H1 | `clamp(2.5rem, 5vw, 4.5rem)` | 500 | 1.1 | `-0.02em` | Hero 主标题 |
| H2 | `clamp(2rem, 4vw, 3rem)` | 500 | 1.2 | `-0.01em` | 模块标题 |
| H3 | `clamp(1.5rem, 3vw, 2.25rem)` | 500 | 1.25 | `0em` | 子模块标题 |
| H4 | `clamp(1.25rem, 2vw, 1.5rem)` | 500 | 1.3 | `0em` | 卡片标题 |
| Body | `1rem` | 400 | 1.6 | `0em` | 正文 |
| Small | `0.875rem` | 400 | 1.5 | `0.01em` | 辅助文本 |
| Caption | `0.75rem` | 400 | 1.4 | `0.02em` | 注释、标签 |

---

## 间距系统

### 基础间距单位（Design Tokens）

基于 `4px` 系统，使用 Tailwind 的间距标尺：

| 等级 | 值 | rem | Tailwind 类 | 用途 |
|------|-----|-----|------------|------|
| 0 | 0 | `0` | `0` | 无间距 |
| 1 | 4px | `0.25rem` | `1` | 微小间距 |
| 2 | 8px | `0.5rem` | `2` | 小间距 |
| 3 | 12px | `0.75rem` | `3` | 中小间距 |
| 4 | 16px | `1rem` | `4` | 中等间距 |
| 5 | 20px | `1.25rem` | `5` | 中大间距 |
| 6 | 24px | `1.5rem` | `6` | 大间距 |
| 8 | 32px | `2rem` | `8` | 超大间距 |
| 10 | 40px | `2.5rem` | `10` | 模块内大间距 |
| 12 | 48px | `3rem` | `12` | 模块内大间距 |
| 16 | 64px | `4rem` | `16` | 模块间距 |
| 20 | 80px | `5rem` | `20` | 大模块间距 |
| 24 | 96px | `6rem` | `24` | 大模块间距 |
| 32 | 128px | `8rem` | `32` | 超大模块间距 |

### 使用场景

**内边距（Padding）：**
- 按钮：`px-8 py-4`（32px × 16px）
- 卡片：`p-6` 或 `p-8`（24px 或 32px）
- Section：`py-20` 或 `py-32`（80px 或 128px）

**外边距（Margin）：**
- 元素间距：`mb-6` 或 `mb-8`（24px 或 32px）
- 段落间距：`mb-10` 或 `mb-12`（40px 或 48px）
- Section 间距：通过 Section 的 `py` 控制

### 模块间距

| 位置 | 间距 | Tailwind 类 | 说明 |
|------|------|------------|------|
| 模块之间 | 96px-128px | `py-24` / `py-32` | 桌面端 |
| 模块内部 | 48px-64px | `py-12` / `py-16` | 桌面端 |
| 移动端 | 减半 | `py-12` / `py-16` | 响应式适配 |

### 响应式适配

- 桌面端（>1024px）：使用完整间距
- 平板端（768px-1024px）：间距缩小 25%
- 移动端（<768px）：间距缩小 50%

---

## 首页各模块目标

### 1. Hero 首屏

| 字段 | 说明 |
|------|------|
| 目标 | 建立高级第一印象，传达品牌名与核心价值 |
| 背景 | 深色（纯黑或深灰） |
| 内容 | 品牌名 VANTA + 核心 Slogan |
| 视觉 | 极简、留白充足、标题大 |
| 动效 | 淡入，轻微上移（可选） |

### 2. 能力展示区

| 字段 | 说明 |
|------|------|
| 目标 | 快速说明提供的服务类型 |
| 背景 | 浅色或深色（与 Hero 形成对比） |
| 内容 | 网页开发 / 小程序开发 / App 开发 / 定制合作 |
| 布局 | 卡片式或列表式 |
| 视觉 | 清晰、易读、图标克制 |

### 3. Why work with me

| 字段 | 说明 |
|------|------|
| 目标 | 展示核心优势与差异化价值 |
| 内容 | 3-4 个核心优势点 |
| 视觉 | 重点突出，文案精炼 |

### 4. 项目案例区

| 字段 | 说明 |
|------|------|
| 目标 | 展示实际能力与作品 |
| 内容 | 3-4 个精选案例 |
| 布局 | 卡片式或网格 |
| 视觉 | 案例图 + 名称 + 简述 |

### 5. 合作流程区

| 字段 | 说明 |
|------|------|
| 目标 | 让客户了解合作方式 |
| 内容 | 3-5 个流程步骤 |
| 视觉 | 清晰、易懂、步骤化 |

### 6. About 区

| 字段 | 说明 |
|------|------|
| 目标 | 建立个人信任感 |
| 内容 | 个人简介、理念、背景 |
| 视觉 | 亲切但不失专业 |

### 7. CTA 联系区

| 字段 | 说明 |
|------|------|
| 目标 | 引导客户行动，完成转化 |
| 内容 | 行动号召文案 + 联系方式/表单 |
| 视觉 | 突出、清晰、易操作 |
| 背景 | 深色或强调色背景 |

---

## 动效原则

### 缓动曲线（Design Tokens）

| 名称 | 值 | CSS 变量 | 用途 |
|------|-----|----------|------|
| linear | `linear` | `--ease-linear` | 匀速运动 |
| ease | `cubic-bezier(0.4, 0, 0.2, 1)` | `--ease-default` | 默认缓动 |
| ease-in | `cubic-bezier(0.4, 0, 1, 1)` | `--ease-in` | 进入缓动 |
| ease-out | `cubic-bezier(0, 0, 0.2, 1)` | `--ease-out` | 退出缓动 |
| ease-in-out | `cubic-bezier(0.4, 0, 0.2, 1)` | `--ease-in-out` | 进出缓动 |
| **smooth** | `cubic-bezier(0.16, 1, 0.3, 1)` | `--ease-smooth` | **Apple 风格高级缓动** |
| smooth-in | `cubic-bezier(0.7, 0, 0.84, 0)` | `--ease-smooth-in` | 高级进入 |
| smooth-out | `cubic-bezier(0.16, 1, 0.3, 1)` | `--ease-smooth-out` | 高级退出 |
| bounce | `cubic-bezier(0.68, -0.55, 0.265, 1.55)` | `--ease-bounce` | 弹性效果（少用） |

### 动画时长（Design Tokens）

| 名称 | 值 | CSS 变量 | 用途 |
|------|-----|----------|------|
| instant | `0ms` | `--duration-instant` | 即时 |
| fast | `150ms` | `--duration-fast` | 快速交互 |
| normal | `300ms` | `--duration-normal` | 默认动画 |
| slow | `500ms` | `--duration-slow` | 慢速动画 |
| slower | `700ms` | `--duration-slower` | 更慢动画 |
| very-slow | `1000ms` | `--duration-very-slow` | 极慢动画（少用） |

### 动效类型

| 类型 | 说明 | 克制程度 | 推荐缓动 | 推荐时长 |
|------|------|----------|----------|----------|
| 淡入 | 元素加载时淡入 | ✅ 推荐使用 | `smooth` | `300ms-500ms` |
| 上移 | 元素加载时轻微上移 | ✅ 推荐使用 | `smooth` | `500ms-700ms` |
| Scroll-linked | 滚动触发动效 | ✅ 推荐使用 | `smooth` | `500ms` |
| 轻微视差 | 背景与前景轻微错位 | ⚠️ 谨慎使用 | `linear` | 持续 |
| Sticky | 粘性定位效果 | ✅ 推荐使用 | - | - |
| 缩放 | 轻微缩放（0.95-1.05） | ✅ 推荐使用 | `smooth` | `300ms-500ms` |
| 旋转 | 极小角度旋转（±0.8°） | ⚠️ 谨慎使用 | `smooth` | `500ms-700ms` |
| 模糊 | 动态模糊效果 | ⚠️ 谨慎使用 | `smooth` | `300ms-500ms` |

### 动效参数推荐

**默认推荐：**
- 缓动函数：`cubic-bezier(0.16, 1, 0.3, 1)`（Apple 风格）
- 持续时间：`300ms-700ms`（根据动画类型）
- 延迟：`0ms-200ms`（stagger 效果）

**Framer Motion 使用示例：**
```tsx
transition: {
  duration: 0.5,
  ease: [0.16, 1, 0.3, 1],
  staggerChildren: 0.12,
  delayChildren: 0.15,
}
```

### 动效原则

- ✅ 动效必须**轻、慢、克制**
- ✅ 动效服务于内容，不是炫技
- ✅ 优先使用 `cubic-bezier(0.16, 1, 0.3, 1)` 高级缓动
- ✅ 使用 stagger 效果营造节奏感
- ❌ 不要廉价科技感
- ❌ 不要复杂 3D
- ❌ 不要过度炫技
- ❌ 不要快速闪烁
- ❌ 不要使用默认的 `ease-in-out`（太普通）

---

## 移动端策略

### 断点定义（Design Tokens）

| 断点 | 宽度范围 | CSS 变量 | Tailwind 类 | 策略 |
|------|----------|----------|------------|------|
| sm | 640px | `--breakpoint-sm` | `sm:` | 小屏优化起点 |
| md | 768px | `--breakpoint-md` | `md:` | **平板起点** |
| lg | 1024px | `--breakpoint-lg` | `lg:` | **桌面起点** |
| xl | 1280px | `--breakpoint-xl` | `xl:` | 大屏优化 |
| 2xl | 1536px | `--breakpoint-2xl` | `2xl:` | 超大屏 |

### 响应式策略

| 设备 | 宽度 | 布局 | 间距 | 导航 |
|------|------|------|------|------|
| 移动端 | < 768px | 单列 | 间距减半 | 汉堡菜单 |
| 平板端 | 768px-1024px | 双列 | 缩小 25% | 简化导航 |
| 桌面端 | > 1024px | 多列 | 完整间距 | 完整导航 |

### 移动端适配原则

- ✅ 文字大小不缩小（保证可读性）
- ✅ 间距适当减小（节省空间）
- ✅ 图片自适应宽度
- ✅ 导航简化（汉堡菜单）
- ✅ 触摸友好（按钮最小 44px）
- ✅ 避免水平滚动
- ✅ 优化点击区域（最小 44×44px）

### 响应式排版

**使用 clamp() 函数实现流式排版：**
```css
h1 { font-size: clamp(2.5rem, 5vw, 4.5rem); }
h2 { font-size: clamp(2rem, 4vw, 3rem); }
h3 { font-size: clamp(1.5rem, 3vw, 2.25rem); }
```

**Tailwind 响应式类：**
```tsx
className="text-4xl md:text-6xl lg:text-7xl"
```

---

## 设计总纲

| 字段 | 内容 |
|------|------|
| 网站类型 | 个人品牌型高端定制开发官网 |
| 核心表达 | 把想法，做成可上线的产品 |
| 风格 | 高级极简、苹果式留白、品牌官网感 |
| 首屏 | 深色 |
| 后续 | 深浅交替 |
| 重点 | 静态排版先高级，再做动效 |
| 技术栈 | Next.js + React + Tailwind CSS + Framer Motion |

---

## 设计令牌系统（Design Tokens）

### 文件结构

```
src/styles/
├── design-tokens.ts    # 核心设计令牌（TypeScript）
└── index.ts            # 统一导出
```

### 使用方式

**TypeScript 中导入：**
```tsx
import { colors, typography, spacing, easings } from '@/styles';

// 使用示例
const bgColor = colors.primary.black;
const fontSize = typography.fontSize['2xl'];
const easing = easings.smooth;
```

**CSS 变量直接使用：**
```css
.element {
  background-color: var(--color-black);
  color: var(--gray-400);
  font-size: var(--font-size-2xl);
  transition-timing-function: var(--ease-smooth);
}
```

### 核心导出

| 导出 | 类型 | 说明 |
|------|------|------|
| `colors` | Object | 配色方案（主色、灰度、功能色、透明度） |
| `typography` | Object | 排版系统（字体、大小、字重、行高、层级） |
| `spacing` | Object | 间距系统（0-32 标尺） |
| `radii` | Object | 圆角系统（none-full） |
| `shadows` | Object | 阴影系统（sm-2xl） |
| `easings` | Object | 缓动曲线（标准 + Apple 风格） |
| `durations` | Object | 动画时长（instant-very-slow） |
| `breakpoints` | Object | 断点系统（sm-2xl） |
| `zIndices` | Object | 层级系统（hide-tooltip） |

---

**最后更新**：2026-03-18（阶段 4：设计系统建立）
