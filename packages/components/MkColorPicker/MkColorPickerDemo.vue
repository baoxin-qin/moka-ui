<template>
  <div class="demo-wrapper">
    <h2>MkColorPicker 颜色选择器</h2>

    <section>
      <h3>基本用法</h3>
      <MkColorPicker :defaultValue="value1" @change="value1 = $event" />
      <p class="demo-tip">当前颜色: {{ value1 }}</p>
    </section>

    <section>
      <h3>不同默认颜色</h3>
      <div class="demo-row">
        <MkColorPicker :defaultValue="value2" @change="value2 = $event" />
        <MkColorPicker :defaultValue="value3" @change="value3 = $event" />
        <MkColorPicker :defaultValue="value4" @change="value4 = $event" />
      </div>
      <p class="demo-tip">
        {{ value2 }} / {{ value3 }} / {{ value4 }}
      </p>
    </section>

    <section>
      <h3>禁用状态</h3>
      <MkColorPicker :defaultValue="value5" disabled @change="value5 = $event" />
      <p class="demo-tip">当前颜色: {{ value5 }}</p>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { MkColorPicker } from './index'

const value1 = ref('#5A8F6E')
const value2 = ref('#A85E5E')
const value3 = ref('#6B9992')
const value4 = ref('#C99E68')
const value5 = ref('#79A876')
</script>

<style scoped>
.demo-wrapper {
  padding: 20px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

h2 {
  margin-bottom: 24px;
  color: #3D3A33;
}

h3 {
  margin: 16px 0 12px;
  font-size: 14px;
  color: #635E54;
}

section {
  margin-bottom: 24px;
  padding: 16px;
  background-color: #F9F7F2;
  border-radius: 8px;
}

.demo-row {
  display: flex;
  gap: 16px;
  align-items: center;
  flex-wrap: wrap;
}

.demo-tip {
  margin-top: 8px;
  font-size: 13px;
  color: #8C8679;
}
</style>
