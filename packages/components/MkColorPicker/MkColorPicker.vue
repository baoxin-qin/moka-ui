<template>
  <div :class="wrapperClass" :aria-disabled="disabled">
    <!-- 颜色预览块 -->
    <div
      :class="swatchClass"
      :style="{ backgroundColor: innerValue }"
      @click="openPicker"
    />

    <!-- 十六进制值显示 -->
    <span :class="valueClass" @click="openPicker">
      {{ innerValue }}
    </span>

    <!-- 隐藏的原生颜色输入 -->
    <input
      ref="inputRef"
      type="color"
      class="mk-color-picker__native"
      :value="innerValue"
      :disabled="disabled"
      @change="onChange"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import type { MkColorPickerProps, MkColorPickerEmits } from './MkColorPicker.type'

const props = withDefaults(defineProps<MkColorPickerProps>(), {
  defaultValue: '#5A8F6E',
  disabled: false,
})

const emit = defineEmits<MkColorPickerEmits>()

const inputRef = ref<HTMLInputElement | null>(null)
const innerValue = ref(props.defaultValue)

// 监听外部值变化
watch(
  () => props.defaultValue,
  (val) => {
    innerValue.value = val
  },
)

const wrapperClass = 'mk-color-picker'

const swatchClass = computed(() => [
  'mk-color-picker__swatch',
  { 'mk-color-picker__swatch--disabled': props.disabled },
])

const valueClass = computed(() => [
  'mk-color-picker__value',
  { 'mk-color-picker__value--disabled': props.disabled },
])

// 打开原生颜色选择器
function openPicker() {
  if (props.disabled) return
  inputRef.value?.click()
}

// 原生 input change 事件
function onChange(e: Event) {
  const target = e.target as HTMLInputElement
  innerValue.value = target.value
  emit('change', target.value)
}
</script>

<style lang="scss">
@use './MkColorPicker.scss';
</style>
