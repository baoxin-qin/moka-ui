<template>
  <div class="demo-wrapper">
    <h2>MkSlider 滑动选择器</h2>

    <section>
      <h3>基本用法</h3>
      <MkSlider :defaultValue="value1" @change="value1 = $event" />
      <p class="demo-tip">当前值: {{ value1 }}</p>
    </section>

    <section>
      <h3>不同尺寸</h3>
      <div class="demo-item">
        <span class="demo-label">small</span>
        <MkSlider :defaultValue="value7" size="small" @change="value7 = $event" />
        <span class="demo-value">{{ value7 }}</span>
      </div>
      <div class="demo-item">
        <span class="demo-label">medium</span>
        <MkSlider :defaultValue="value8" size="medium" @change="value8 = $event" />
        <span class="demo-value">{{ value8 }}</span>
      </div>
      <div class="demo-item">
        <span class="demo-label">large</span>
        <MkSlider :defaultValue="value9" size="large" @change="value9 = $event" />
        <span class="demo-value">{{ value9 }}</span>
      </div>
    </section>

    <section>
      <h3>自定义范围</h3>
      <MkSlider :defaultValue="value2" :min="0" :max="100" :step="5" @change="value2 = $event" />
      <p class="demo-tip">范围 0-100，步长 5，当前值: {{ value2 }}</p>
    </section>

    <section>
      <h3>禁用状态</h3>
      <MkSlider :defaultValue="value3" disabled @change="value3 = $event" />
      <p class="demo-tip">当前值: {{ value3 }}</p>
    </section>

    <section>
      <h3>不同范围组合</h3>
      <div class="demo-item">
        <span class="demo-label">0-10</span>
        <MkSlider :defaultValue="value4" :min="0" :max="10" @change="value4 = $event" />
        <span class="demo-value">{{ value4 }}</span>
      </div>
      <div class="demo-item">
        <span class="demo-label">0-50</span>
        <MkSlider :defaultValue="value5" :min="0" :max="50" @change="value5 = $event" />
        <span class="demo-value">{{ value5 }}</span>
      </div>
      <div class="demo-item">
        <span class="demo-label">-10-10</span>
        <MkSlider :defaultValue="value6" :min="-10" :max="10" @change="value6 = $event" />
        <span class="demo-value">{{ value6 }}</span>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { MkSlider } from './index'

const value1 = ref(5)
const value2 = ref(30)
const value3 = ref(7)
const value4 = ref(3)
const value5 = ref(25)
const value6 = ref(0)
const value7 = ref(4)
const value8 = ref(5)
const value9 = ref(6)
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

.demo-tip {
  margin-top: 8px;
  font-size: 13px;
  color: #8C8679;
}

.demo-item {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.demo-label {
  font-size: 13px;
  color: #635E54;
  min-width: 50px;
  text-align: right;
}

.demo-value {
  font-size: 14px;
  font-weight: 500;
  color: #3D3A33;
  min-width: 32px;
}
</style>
