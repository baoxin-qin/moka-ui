# MkCard API

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `title` | `string` | `'标题'` | 卡片标题，空字符串时标题区域隐藏 |
| `border` | `boolean` | `true` | 是否显示边框。`true` 时使用实线边框，`false` 时去除边框并添加阴影 |
| `align` | `'left' \| 'center' \| 'right'` | `'left'` | 标题和 footer 的水平对齐方式 |
| `hr` | `boolean` | `false` | 是否在标题和正文之间显示虚线分割线 |
| `contents` | `string[]` | `[]` | 正文内容数组，每一项渲染为一个 `<p>` 段落 |
| `footer` | `string` | `''` | 底部文字，空字符串时底部区域隐藏 |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | 卡片尺寸，控制内边距和字号大小 |

## Slots

| 插槽名 | 说明 |
|--------|------|
| `header` | 自定义标题区域，会覆盖 `title` prop |
| `default` | 自定义内容区域，会覆盖 `contents` prop |
| `footer` | 自定义底部区域，会覆盖 `footer` prop |

## size

| 值 | padding | 标题字号 | 正文字号 | 底部字号 |
|----|---------|--------|--------|---------|
| `small` | `12px` | `14px` | `13px` | `12px` |
| `medium` | `20px` | `16px` | `14px` | `13px` |
| `large` | `28px` | `18px` | `16px` | `14px` |

## border / 无边框

| border | 效果 |
|--------|------|
| `true` | 卡片带 `1px` 实线边框（`#D9D4CB`） |
| `false` | 去除边框，改为浅阴影，hover 时阴影加深 |

## 插槽优先级

当同时使用 prop 和对应插槽时，**插槽优先**：

- `header` 插槽 → 覆盖 `title`
- `default` 插槽 → 覆盖 `contents`
- `footer` 插槽 → 覆盖 `footer`
