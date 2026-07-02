# MkSwitch API

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `checked` | `boolean` | `false` | 是否选中 |
| `disabled` | `boolean` | `false` | 是否禁用，禁用后不可点击 |
| `label` | `boolean` | `true` | 是否显示 label 文字，`true` 时在开关两侧显示 `labelTrue` / `labelFalse` |
| `labelTrue` | `string` | `'真'` | 选中状态时显示的文本，位于开关右侧 |
| `labelFalse` | `string` | `'假'` | 未选中状态时显示的文本，位于开关左侧 |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | 开关大小，控制轨道和滑块的尺寸 |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `changeToTrue` | `(e: Event)` | 开关从未选中切换到选中时触发 |
| `changeToFalse` | `(e: Event)` | 开关从选中切换到未选中时触发 |

## size

| 值 | 轨道 (宽×高) | 滑块 | label 字号 |
|----|-------------|------|-----------|
| `small` | `28px × 16px` | `12px` | `12px` |
| `medium` | `40px × 22px` | `18px` | `14px` |
| `large` | `52px × 28px` | `24px` | `16px` |

## 交互说明

- **点击 / 键盘**：点击轨道或通过 `Enter` / `Space` 键均可切换状态
- **视觉反馈**：选中时轨道变为草木绿 `#5A8F6E`，滑块平移到右侧；未选中时轨道为浅灰 `#D9D4CB`
- **动画**：滑块位移和颜色切换均有 `0.25s` 过渡动画
- **焦点态**：`focus-visible` 时显示森系绿色阴影
- **禁用态**：整体降低不透明度，`cursor: not-allowed`，所有交互均被阻止
- **无障碍**：外层元素设置 `role="switch"`、`aria-checked`、`aria-disabled` 属性
