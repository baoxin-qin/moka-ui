<template>
  <div :class="cardClass">
    <!-- 标题区域 -->
    <div v-if="title || $slots.header" :class="headerClass">
      <slot name="header">
        {{ title }}
      </slot>
    </div>

    <!-- 分割线 -->
    <div v-if="hr && (title || $slots.header)" class="mk-card__divider" />

    <!-- 内容区域 -->
    <div class="mk-card__body">
      <p v-for="(content, idx) in contents" :key="idx">{{ content }}</p>
      <slot />
    </div>

    <!-- 底部区域 -->
    <div v-if="footer || $slots.footer" :class="footerClass">
      <slot name="footer">
        {{ footer }}
      </slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { MkCardProps } from './MkCard.type'

const props = withDefaults(defineProps<MkCardProps>(), {
  border: true,
  title: '标题',
  align: 'left',
  hr: false,
  contents: () => [],
  footer: '',
  size: 'medium',
})

const cardClass = computed(() => [
  'mk-card',
  `mk-card--${props.size}`,
  {
    'mk-card--border': props.border,
    'mk-card--no-border': !props.border,
  },
])

const headerClass = computed(() => [
  'mk-card__header',
  `mk-card__header--${props.align}`,
])

const footerClass = computed(() => [
  'mk-card__footer',
  `mk-card__footer--${props.align}`,
])
</script>

<style lang="scss">
@use './MkCard.scss';
</style>
