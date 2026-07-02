<template>
  <div
    :class="switchClass"
    role="switch"
    :aria-checked="checked"
    :aria-disabled="disabled"
    :tabindex="disabled ? -1 : 0"
    @click="toggle"
    @keydown.enter.prevent="toggle"
    @keydown.space.prevent="toggle"
  >
    <span v-if="label" class="mk-switch__label mk-switch__label--false">
      {{ labelFalse }}
    </span>
    <div class="mk-switch__track">
      <div class="mk-switch__thumb" />
    </div>
    <span v-if="label" class="mk-switch__label mk-switch__label--true">
      {{ labelTrue }}
    </span>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import type { MkSwitchProps, MkSwitchEmits } from './MkSwitch.type'

const props = withDefaults(defineProps<MkSwitchProps>(), {
  checked: false,
  disabled: false,
  label: true,
  labelTrue: '真',
  labelFalse: '假',
  size: 'medium',
})

const emit = defineEmits<MkSwitchEmits>()

const innerChecked = ref(props.checked)

watch(
  () => props.checked,
  (val) => {
    innerChecked.value = val
  },
)

const switchClass = computed(() => [
  'mk-switch',
  `mk-switch--${props.size}`,
  {
    'mk-switch--checked': innerChecked.value,
    'mk-switch--disabled': props.disabled,
    'mk-switch--label': props.label,
  },
])

function toggle(e: Event) {
  if (props.disabled) return
  innerChecked.value = !innerChecked.value
  if (innerChecked.value) {
    emit('changeToTrue', e)
  } else {
    emit('changeToFalse', e)
  }
}
</script>

<style lang="scss">
@use './MkSwitch.scss';
</style>
