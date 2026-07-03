<template>
  <div :class="wrapperClass">
    <!-- 滑条背景轨道 -->
    <div
      class="mk-slider__rail"
      @click="onRailClick"
    >
      <!-- 已激活轨道 -->
      <div class="mk-slider__track" :style="trackStyle" />

      <!-- 滑块 -->
      <div
        :class="thumbClass"
        :style="thumbStyle"
        role="slider"
        :aria-valuemin="min"
        :aria-valuemax="max"
        :aria-valuenow="innerValue"
        :aria-disabled="disabled"
        :tabindex="disabled ? -1 : 0"
        @mousedown="onThumbMouseDown"
        @touchstart.prevent="onThumbTouchStart"
        @keydown.left.prevent="onKeyDecrease"
        @keydown.right.prevent="onKeyIncrease"
      />
    </div>

    <!-- 数值提示 -->
    <span v-if="showValue" class="mk-slider__value">
      {{ innerValue }}
    </span>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import type { MkSliderProps, MkSliderEmits } from './MkSlider.type'

const props = withDefaults(defineProps<MkSliderProps>(), {
  defaultValue: 0,
  disabled: false,
  min: 0,
  max: 10,
  step: 1,
  size: 'medium',
})

const emit = defineEmits<MkSliderEmits>()

const innerValue = ref(clamp(props.defaultValue))

// 限制值在范围内
function clamp(value: number): number {
  if (value < props.min) return props.min
  if (value > props.max) return props.max
  return value
}

// 按步长对齐
function toStepped(value: number): number {
  const stepped = Math.round((value - props.min) / props.step) * props.step + props.min
  return clamp(stepped)
}

// 百分比转换
function valueToPercent(value: number): number {
  return ((value - props.min) / (props.max - props.min)) * 100
}

function percentToValue(percent: number): number {
  const raw = (percent / 100) * (props.max - props.min) + props.min
  return toStepped(raw)
}

// 滑条百分比
const percent = computed(() => valueToPercent(innerValue.value))

// 轨道样式
const trackStyle = computed(() => ({
  width: percent.value + '%',
}))

// 滑块样式
const thumbStyle = computed(() => ({
  left: percent.value + '%',
}))

const wrapperClass = computed(() => [
  'mk-slider',
  `mk-slider--${props.size}`,
  {
    'mk-slider--disabled': props.disabled,
    'mk-slider--with-value': showValue,
  },
])

const thumbClass = computed(() => [
  'mk-slider__thumb',
  {
    'mk-slider__thumb--dragging': dragging.value,
    'mk-slider__thumb--disabled': props.disabled,
  },
])

// 是否显示数值
const showValue = true

// 拖拽状态
const dragging = ref(false)

// ---- 鼠标交互 ----
function getValueFromClientX(clientX: number): number {
  const rail = document.querySelector('.mk-slider__rail')
  if (!rail) return innerValue.value

  const rect = rail.getBoundingClientRect()
  const clickedPercent = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100))
  return percentToValue(clickedPercent)
}

function onThumbMouseDown(e: MouseEvent) {
  if (props.disabled) return
  dragging.value = true
  e.preventDefault()

  const onMouseMove = (e: MouseEvent) => {
    const val = getValueFromClientX(e.clientX)
    setValue(val)
  }

  const onMouseUp = () => {
    dragging.value = false
    document.removeEventListener('mousemove', onMouseMove)
    document.removeEventListener('mouseup', onMouseUp)
  }

  document.addEventListener('mousemove', onMouseMove)
  document.addEventListener('mouseup', onMouseUp)
}

function onRailClick(e: MouseEvent) {
  if (props.disabled) return
  const val = getValueFromClientX(e.clientX)
  setValue(val)
}

// ---- 触摸交互 ----
function onThumbTouchStart(_e: TouchEvent) {
  if (props.disabled) return
  dragging.value = true

  const onTouchMove = (e: TouchEvent) => {
    const val = getValueFromClientX(e.touches[0].clientX)
    setValue(val)
  }

  const onTouchEnd = () => {
    dragging.value = false
    document.removeEventListener('touchmove', onTouchMove)
    document.removeEventListener('touchend', onTouchEnd)
  }

  document.addEventListener('touchmove', onTouchMove, { passive: false })
  document.addEventListener('touchend', onTouchEnd)
}

// ---- 键盘交互 ----
function onKeyIncrease() {
  if (props.disabled) return
  const val = toStepped(innerValue.value + props.step)
  setValue(val)
}

function onKeyDecrease() {
  if (props.disabled) return
  const val = toStepped(innerValue.value - props.step)
  setValue(val)
}

// ---- 值更新 ----
function setValue(value: number) {
  const clamped = clamp(value)
  if (clamped !== innerValue.value) {
    innerValue.value = clamped
    emit('change', clamped)
  }
}

// 监听 props 变化（外部控制场景）
watch(
  () => props.defaultValue,
  (val) => {
    innerValue.value = clamp(val)
  },
)
</script>

<style lang="scss">
@use './MkSlider.scss';
</style>
