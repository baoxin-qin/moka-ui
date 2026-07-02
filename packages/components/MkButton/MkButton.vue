<template>
  <button
    :class="buttonClass"
    :disabled="disabled"
    @click="handleClick"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { MkButtonProps, MkButtonEmits } from './MkButton.type'

const props = withDefaults(defineProps<MkButtonProps>(), {
  block: false,
  disabled: false,
  ghost: false,
  shape: 'rectangle',
  size: 'medium',
  type: 'default',
  variant: 'base',
})

const emit = defineEmits<MkButtonEmits>()

const buttonClass = computed(() => [
  'mk-button',
  `mk-button--${props.type}`,
  `mk-button--${props.variant}`,
  `mk-button--${props.shape}`,
  `mk-button--${props.size}`,
  {
    'mk-button--block': props.block,
    'mk-button--disabled': props.disabled,
    'mk-button--ghost': props.ghost,
  },
])

function handleClick(e: Event) {
  if (props.disabled) return
  emit('click', e)
}
</script>

<style lang="scss">
@use './MkButton.scss';
</style>
