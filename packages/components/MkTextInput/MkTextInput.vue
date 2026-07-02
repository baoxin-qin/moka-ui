<template>
  <textarea
    ref="textareaRef"
    :class="inputClass"
    :disabled="disabled"
    :maxlength="maxLength"
    :minlength="minLength"
    :placeholder="placeholder"
    :value="innerValue"
    @input="onInput"
    @blur="onBlur"
  />
</template>

<script setup lang="ts">
import { ref, computed, onBeforeUnmount } from 'vue'
import { debounce } from '../../utils/index'
import type { MkTextInputProps, MkTextInputEmits } from './MkTextInput.type'

const props = withDefaults(defineProps<MkTextInputProps>(), {
  disabled: false,
  maxLength: 1024,
  minLength: 0,
  placeholder: '请输入文本',
  size: 'medium',
})

const emit = defineEmits<MkTextInputEmits>()

const innerValue = ref('')

// 创建防抖的 update 发射器，防止过快输入导致事件频发
const debouncedEmit = debounce((value: string) => {
  emit('update', value)
}, 250)

const inputClass = computed(() => [
  'mk-text-input',
  `mk-text-input--${props.size}`,
  {
    'mk-text-input--disabled': props.disabled,
  },
])

function onInput(e: Event) {
  const target = e.target as HTMLTextAreaElement
  innerValue.value = target.value
  debouncedEmit(target.value)
}

// blur 时立即 flush 防抖中的值，防止最后一次输入丢失
function onBlur(e: Event) {
  const target = e.target as HTMLTextAreaElement
  emit('update', target.value)
}

// 组件卸载前 flush
onBeforeUnmount(() => {
  if (innerValue.value) {
    emit('update', innerValue.value)
  }
})
</script>

<style lang="scss">
@use './MkTextInput.scss';
</style>
