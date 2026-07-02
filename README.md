# Moka UI

基于 Vue 3 的轻量通用 UI 组件库，森系配色，开箱即用。

## 特性

- **Vue 3 + TypeScript**：完整的类型提示，编码更安心
- **森系设计**：草木绿主色，低饱和暖调，护眼舒适
- **轻量简洁**：只包含常用的现代化 UI 组件，无冗余
- **中文友好**：纯中文文档与 API 说明，上手零负担
- **Vite 构建**：快速的开发体验与高效的打包产物

## 组件

| 组件 | 说明 |
|------|------|
| MkButton | 按钮，支持 6 种类型 × 5 种风格 × 3 种尺寸 × 4 种形状 |
| MkCard | 卡片容器，支持标题 / 内容 / 底部三区布局 |
| MkRadio / MkRadioGroup | 单选框与单选框组，独立或分组使用 |
| MkSwitch | 开关，纯 div 实现，支持标签与尺寸定制 |
| MkTextInput | 多行文本输入框，内置防抖优化 |

## 快速开始

### 安装

```bash
git clone https://github.com/baoxin-qin/moka-ui.git
cd moka-ui
pnpm i
pnpm run build
```

### 全局注册

```ts
// main.ts
import { createApp } from 'vue'
import MokaUI from 'moka-ui'
import 'moka-ui/dist/index.css'
import App from './App.vue'

const app = createApp(App)
app.use(MokaUI)
app.mount('#app')
```

### 按需引入

```vue
<script setup lang="ts">
import { MkButton, MkCard } from 'moka-ui'
</script>

<template>
  <MkButton type="primary">提交</MkButton>
  <MkCard title="卡片标题" :contents="['内容段落']" />
</template>
```

## 本地开发

```bash
pnpm run dev      # 启动 playground，左侧选择组件预览
pnpm run build    # 构建组件库
pnpm run preview  # 预览构建产物
```

## 技术栈

- **框架**：Vue 3（Composition API + `<script setup>`）
- **语言**：TypeScript
- **样式**：SCSS + BEM 命名
- **构建**：Vite + vue-tsc
- **包管理**：pnpm

## 设计体系

以「森系」为核心，整体色调取自森林与自然：

| 色值 | 用途 |
|------|------|
| `#5A8F6E` 草木绿 | 主色，选中 / 激活 / 焦点 |
| `#79A876` 嫩苔绿 | 成功态 |
| `#C99E68` 暖土橙 | 警告态 |
| `#A85E5E` 浆果红 | 危险 / 错误态 |
| `#6B9992` 雾青 | 辅助信息 |
| `#F3F1EC` 浅灰褐 | 默认底色 |

## License

MIT
