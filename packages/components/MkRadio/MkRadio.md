# MkRadio / MkRadioGroup API

## MkRadio Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `checked` | `boolean` | `false` | 是否选中，独立使用时生效；在 `MkRadioGroup` 内由 group 控制 |
| `disabled` | `boolean` | `false` | 是否禁用 |
| `label` | `string` | `'单选'` | 标签文本，空字符串时隐藏文字区域 |
| `shape` | `'circle' \| 'square'` | `'square'` | 指示器形状，圆形或方形 |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | 指示器和文字大小 |
| `value` | `number` | `0` | 选项对应的值，在 `MkRadioGroup` 内用于和被选中值进行匹配 |

## MkRadio Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `change` | `(e: Event)` | 点击 radio 时触发，`disabled` 为 `true` 时不触发 |

## MkRadio Slots

| 插槽名 | 说明 |
|--------|------|
| `default` | 自定义标签内容，会覆盖 `label` prop |

## MkRadioGroup Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `modelValue` | `number` | — | `v-model` 绑定，表示当前选中的 `value` |

## MkRadioGroup Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `update:modelValue` | `(value: number)` | `v-model` 更新事件，选中项变化时触发 |

## MkRadioGroup Slots

| 插槽名 | 说明 |
|--------|------|
| `default` | 放置 `MkRadio` 子组件 |

## size

| 值 | 指示器尺寸 | 内点尺寸 | 文字字号 |
|----|---------|--------|---------|
| `small` | `14px` | `6px` | `12px` |
| `medium` | `18px` | `8px` | `14px` |
| `large` | `22px` | `10px` | `16px` |

## 使用模式

### 独立使用

`MkRadio` 单独使用时通过 `checked` 控制选中状态，监听 `change` 事件处理切换。

```
<MkRadio :checked="true" label="选项" @change="handleChange" />
```

### Group 组合使用

将 `MkRadio` 放入 `MkRadioGroup`，通过 `v-model` 绑定选中的值，每个 `MkRadio` 通过 `value` 标识自身。Group 内部通过 `provide/inject` 自动同步选中状态，无需手动管理每个 radio 的 `checked`。

```
<MkRadioGroup v-model="selected">
  <MkRadio :value="1" label="选项一" />
  <MkRadio :value="2" label="选项二" />
</MkRadioGroup>
```

## 交互说明

- **选中态**：指示器边框变为草木绿 `#5A8F6E`，内部弹出同色填充点，文字加深
- **动画**：内点使用 `cubic-bezier` 弹性缩放动画，`0.2s` 过渡
- **hover**：未禁用时边框变绿 + 浅绿底色
- **禁用态**：`opacity: 0.45`，`cursor: not-allowed`
- **焦点**：`focus-visible` 时显示森系绿色阴影
