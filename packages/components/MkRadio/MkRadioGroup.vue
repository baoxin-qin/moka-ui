<template>
  <div :class="groupClass">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed, provide } from 'vue'
import type { MkRadioGroupProps } from './MkRadio.type'

const props = withDefaults(defineProps<MkRadioGroupProps>(), {
  values: () => [],
})

const modelValue = defineModel<number>()

function onChange(val: number) {
  modelValue.value = val
}

provide('mk-radio-group', {
  modelValue: computed(() => modelValue.value),
  onChange,
})

const groupClass = computed(() => [
  'mk-radio-group',
])
</script>
