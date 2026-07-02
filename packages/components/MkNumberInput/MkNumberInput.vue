<template>
  <div :class="wrapperClass">
    <!-- 减少按钮 -->
    <button
      v-if="controls"
      type="button"
      :class="controlBtnClass"
      :disabled="disabled || isMin"
      @click="decrease"
    >
      <span class="mk-number-input__icon">−</span>
    </button>

    <!-- 数字输入框 -->
    <input
      type="number"
      :class="inputClass"
      :disabled="disabled"
      :min="min"
      :max="max"
      :step="step"
      :value="innerValue"
      :placeholder="placeholder"
      @input="onInput"
      @blur="onBlur"
    />

    <!-- 增加按钮 -->
    <button
      v-if="controls"
      type="button"
      :class="controlBtnClass"
      :disabled="disabled || isMax"
      @click="increase"
    >
      <span class="mk-number-input__icon">+</span>
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { debounce } from '../../utils/index'
import type { MkNumberInputProps, MkNumberInputEmits } from './MkNumberInput.type'

const props = withDefaults(defineProps<MkNumberInputProps>(), {
  modelValue: 0,
  disabled: false,
  controls: true,
  step: 1,
  size: 'medium',
  placeholder: '请输入数字',
})

const emit = defineEmits<MkNumberInputEmits>()

const innerValue = ref<number>(props.modelValue)

// 监听外部值变化
watch(
  () => props.modelValue,
  (val) => {
    innerValue.value = val
  },
)

// 判断是否达到最小值
const isMin = computed(() => {
  if (props.min === undefined) return false
  return innerValue.value <= props.min
})

// 判断是否达到最大值
const isMax = computed(() => {
  if (props.max === undefined) return false
  return innerValue.value >= props.max
})

const wrapperClass = computed(() => [
  'mk-number-input',
  `mk-number-input--${props.size}`,
  {
    'mk-number-input--disabled': props.disabled,
    'mk-number-input--controls': props.controls,
  },
])

const inputClass = computed(() => [
  'mk-number-input__input',
  `mk-number-input__input--${props.size}`,
])

const controlBtnClass = computed(() => [
  'mk-number-input__control',
  `mk-number-input__control--${props.size}`,
])

// 防抖发射更新事件
const debouncedEmit = debounce((value: number) => {
  emit('update:modelValue', value)
}, 250)

// 处理输入
function onInput(e: Event) {
  const target = e.target as HTMLInputElement
  const value = parseFloat(target.value) || 0
  innerValue.value = value
  emit('input', value)
  debouncedEmit(value)
}

// 失焦时立即 flush 防抖中的值
function onBlur(e: Event) {
  const target = e.target as HTMLInputElement
  const value = parseFloat(target.value) || 0
  innerValue.value = value
  emit('update:modelValue', value)
}

// 增加
function increase() {
  if (props.disabled || isMax.value) return
  const newValue = innerValue.value + props.step
  innerValue.value = newValue
  emit('input', newValue)
  emit('update:modelValue', newValue)
}

// 减少
function decrease() {
  if (props.disabled || isMin.value) return
  const newValue = innerValue.value - props.step
  innerValue.value = newValue
  emit('input', newValue)
  emit('update:modelValue', newValue)
}
</script>

<style lang="scss">
@use './MkNumberInput.scss';
</style>
