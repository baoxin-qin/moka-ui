<template>
  <label
    :class="radioClass"
    @click="handleClick"
    @keydown.enter.prevent="handleClick"
    @keydown.space.prevent="handleClick"
  >
    <span class="mk-radio__indicator">
      <span v-if="isChecked" class="mk-radio__dot" />
    </span>
    <span v-if="label" class="mk-radio__label">{{ label }}</span>
    <span v-if="$slots.default" class="mk-radio__label">
      <slot />
    </span>
  </label>
</template>

<script setup lang="ts">
import { computed, inject, type Ref } from 'vue'
import type { MkRadioProps, MkRadioEmits } from './MkRadio.type'

const props = withDefaults(defineProps<MkRadioProps>(), {
  checked: false,
  disabled: false,
  label: '单选',
  shape: 'square',
  size: 'medium',
  value: 0,
})

const emit = defineEmits<MkRadioEmits>()

// 注入 radio group 上下文（在 group 内时使用）
const groupCtx = inject<{
  modelValue: Ref<number | undefined>
  onChange: (val: number) => void
} | null>('mk-radio-group', null)

// 是否在 group 内
const inGroup = groupCtx !== null

// 是否选中：group 内由 group 控制，否则由 checked prop 控制
const isChecked = computed(() => {
  if (inGroup) {
    return groupCtx!.modelValue.value === props.value
  }
  return props.checked
})

const radioClass = computed(() => [
  'mk-radio',
  `mk-radio--${props.shape}`,
  `mk-radio--${props.size}`,
  {
    'mk-radio--checked': isChecked.value,
    'mk-radio--disabled': props.disabled,
  },
])

function handleClick(e: Event) {
  if (props.disabled) return
  if (inGroup) {
    groupCtx!.onChange(props.value)
  }
  emit('change', e)
}
</script>

<style lang="scss">
@use './MkRadio.scss';
</style>
