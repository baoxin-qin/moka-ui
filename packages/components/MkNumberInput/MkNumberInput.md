# MkNumberInput 数字输入框

数字输入框组件，基于原生 `<input type="number">` 实现，支持防抖更新。

## 基本用法

```vue
<template>
  <MkNumberInput v-model="value" />
</template>

<script setup>
import { ref } from 'vue'
import { MkNumberInput } from 'moka-ui'

const value = ref(0)
</script>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| modelValue | 绑定值 | `number` | `0` |
| disabled | 是否禁用 | `boolean` | `false` |
| controls | 是否显示增减按钮 | `boolean` | `true` |
| min | 最小值 | `number` | `undefined` |
| max | 最大值 | `number` | `undefined` |
| step | 步长 | `number` | `1` |
| size | 尺寸 | `'small' \| 'medium' \| 'large'` | `'medium'` |
| placeholder | 占位符 | `string` | `'请输入数字'` |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| update:modelValue | 绑定值变化（防抖 250ms） | `(value: number)` |
| input | 输入时触发（实时） | `(value: number)` |

## 使用示例

### 带范围限制
```vue
<MkNumberInput v-model="value" :min="0" :max="100" :step="5" />
```

### 禁用状态
```vue
<MkNumberInput v-model="value" disabled />
```

### 无控制按钮
```vue
<MkNumberInput v-model="value" :controls="false" />
```
