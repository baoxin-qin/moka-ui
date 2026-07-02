# MkButton API

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `type` | `'primary' \| 'success' \| 'danger' \| 'warning' \| 'info' \| 'default'` | `'default'` | 按钮类型，决定主题色 |
| `variant` | `'base' \| 'outline' \| 'text' \| 'dashed' \| 'dotted'` | `'base'` | 按钮风格，控制填充与描边方式 |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | 按钮尺寸 |
| `shape` | `'rectangle' \| 'square' \| 'circle' \| 'round'` | `'rectangle'` | 按钮形状，控制圆角大小 |
| `block` | `boolean` | `false` | 是否为块级元素，`true` 时宽度撑满父容器 |
| `disabled` | `boolean` | `false` | 是否禁用，禁用后不可点击且样式置灰 |
| `ghost` | `boolean` | `false` | 是否为幽灵按钮，适用于深色背景场景 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `click` | `(e: Event)` | 点击按钮时触发，`disabled` 为 `true` 时不触发 |

## Slots

| 插槽名 | 说明 |
|--------|------|
| `default` | 按钮内容，放置文字或图标 |

## type

控制按钮的主题色，对应森系色彩体系：

| 值 | 色值 | 场景 |
|----|------|------|
| `primary` | 草木绿 `#5A8F6E` | 主要操作、确认、提交 |
| `success` | 嫩苔绿 `#79A876` | 成功状态、完成操作 |
| `danger` | 浆果红 `#A85E5E` | 危险操作、删除 |
| `warning` | 暖土橙 `#C99E68` | 警告提示、需注意的操作 |
| `info` | 雾青 `#6B9992` | 信息提示、辅助说明 |
| `default` | 浅灰褐 `#F3F1EC` | 普通按钮、次要操作 |

## variant

| 值 | 说明 |
|----|------|
| `base` | 实心填充，背景使用 `type` 对应色值。`default` 类型为浅灰背景 + 深灰文字，其余类型为白色文字 |
| `outline` | 描边按钮，透明背景 + 彩色实线边框 + 彩色文字，hover 时出现浅色底色 |
| `text` | 纯文字按钮，无边框无背景，hover 时出现浅色底色 |
| `dashed` | 虚线描边，透明背景 + 彩色虚线边框 + 彩色文字 |
| `dotted` | 点状描边，透明背景 + 彩色点状边框 + 彩色文字 |

## size

| 值 | padding | font-size | height | min-width |
|----|---------|-----------|--------|-----------|
| `small` | `4px 12px` | `12px` | `28px` | `56px` |
| `medium` | `8px 20px` | `14px` | `36px` | `72px` |
| `large` | `12px 28px` | `16px` | `44px` | `88px` |

## shape

| 值 | border-radius | 备注 |
|----|---------------|------|
| `rectangle` | `6px` | 默认，轻微圆角矩形 |
| `square` | `0` | 直角矩形 |
| `circle` | `50%` | 正圆形，padding 变为 0，宽高相等 |
| `round` | `999px` | 胶囊形，两侧为半圆 |
