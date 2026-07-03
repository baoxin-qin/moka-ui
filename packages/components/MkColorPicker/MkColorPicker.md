# MkColorPicker 颜色选择器

基于原生 `<input type="color">` 实现的颜色选择器，点击即可调用系统取色器。

## 基本用法

```vue
<template>
  <MkColorPicker :defaultValue="color" @change="color = $event" />
</template>

<script setup>
import { ref } from 'vue'
import { MkColorPicker } from 'moka-ui'

const color = ref('#5A8F6E')
</script>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| defaultValue | 默认颜色值（hex） | `string` | `'#5A8F6E'` |
| disabled | 是否禁用 | `boolean` | `false` |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| change | 颜色变化时触发 | `(value: string)` |
