<template>
  <div class="demo-wrapper">
    <h2>MkNumberInput 数字输入框</h2>

    <section>
      <h3>基本用法</h3>
      <MkNumberInput v-model="value1" />
      <p class="demo-tip">当前值: {{ value1 }}</p>
    </section>

    <section>
      <h3>不同尺寸</h3>
      <div class="demo-row">
        <MkNumberInput v-model="value2" size="small" placeholder="小号" />
        <MkNumberInput v-model="value3" size="medium" placeholder="中号" />
        <MkNumberInput v-model="value4" size="large" placeholder="大号" />
      </div>
    </section>

    <section>
      <h3>带步长和范围</h3>
      <MkNumberInput v-model="value5" :min="0" :max="100" :step="5" />
      <p class="demo-tip">范围 0-100，步长 5，当前值: {{ value5 }}</p>
    </section>

    <section>
      <h3>禁用状态</h3>
      <MkNumberInput v-model="value6" disabled />
    </section>

    <section>
      <h3>无控制按钮</h3>
      <MkNumberInput v-model="value7" :controls="false" />
      <p class="demo-tip">当前值: {{ value7 }}</p>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { MkNumberInput } from './index'

const value1 = ref(0)
const value2 = ref(10)
const value3 = ref(20)
const value4 = ref(30)
const value5 = ref(50)
const value6 = ref(100)
const value7 = ref(0)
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
