# MkSlider 滑动选择器

滑动选择器组件，支持鼠标拖拽、触摸滑动和键盘操作。

## 基本用法

```vue
<template>
  <MkSlider
    :defaultValue="value"
    @change="value = $event"
  />
</template>

<script setup>
import { ref } from 'vue'
import { MkSlider } from 'moka-ui'

const value = ref(0)
</script>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| defaultValue | 默认值 | `number` | `0` |
| disabled | 是否禁用 | `boolean` | `false` |
| min | 最小值 | `number` | `0` |
| max | 最大值 | `number` | `10` |
| step | 步长 | `number` | `1` |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| change | 值发生变化时触发 | `(value: number)` |

## 使用示例

### 自定义范围
```vue
<MkSlider :defaultValue="30" :min="0" :max="100" :step="5" @change="val = $event" />
```

### 禁用状态
```vue
<MkSlider :defaultValue="5" disabled />
```
