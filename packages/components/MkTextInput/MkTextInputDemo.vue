<template>
  <div class="demo-container">
    <h1>MkTextInput 文本输入框组件演示</h1>

    <!-- ==================== 基础用法 ==================== -->
    <section class="demo-section">
      <h2>基础用法</h2>
      <MkTextInput @update="onUpdate('基础', $event)" />
      <p v-if="basicVal" class="demo-feedback">防抖输出值：{{ basicVal }}</p>
    </section>

    <!-- ==================== 尺寸 ==================== -->
    <section class="demo-section">
      <h2>尺寸 (size)</h2>
      <div class="input-row">
        <div class="input-col">
          <span class="input-label">small</span>
          <MkTextInput size="small" placeholder="小尺寸输入框..." />
        </div>
        <div class="input-col">
          <span class="input-label">medium</span>
          <MkTextInput size="medium" placeholder="中尺寸输入框..." />
        </div>
        <div class="input-col">
          <span class="input-label">large</span>
          <MkTextInput size="large" placeholder="大尺寸输入框..." />
        </div>
      </div>
    </section>

    <!-- ==================== 自定义 placeholder ==================== -->
    <section class="demo-section">
      <h2>自定义 placeholder</h2>
      <MkTextInput placeholder="在这里写下你的想法..." />
    </section>

    <!-- ==================== 字符限制 ==================== -->
    <section class="demo-section">
      <h2>字符限制 (maxLength / minLength)</h2>
      <p class="demo-hint">限制最多输入 50 个字符</p>
      <MkTextInput
        :max-length="50"
        :min-length="1"
        placeholder="最多输入 50 字..."
        @update="onUpdate('限制', $event)"
      />
      <p v-if="limitCount > 0" class="demo-counter">已输入 {{ limitCount }} / 50 字符</p>
    </section>

    <!-- ==================== 禁用 ==================== -->
    <section class="demo-section">
      <h2>禁用状态 (disabled)</h2>
      <MkTextInput disabled placeholder="禁用状态，不可输入" />
    </section>

    <!-- ==================== 防抖效果演示 ==================== -->
    <section class="demo-section">
      <h2>防抖效果演示</h2>
      <p class="demo-hint">
        快速输入文字，观察右侧"实时值"即时变化，而"防抖值"仅在停止输入 250ms 后才更新。
        blur 时会立即 flush 最后一次值。
      </p>
      <div class="debounce-demo">
        <MkTextInput
          placeholder="快速打字试试..."
          @update="onDebounceUpdate"
          @update:immediate="onImmediateUpdate"
        />
        <div class="debounce-panel">
          <div class="debounce-item">
            <span class="debounce-label">实时值</span>
            <span class="debounce-value">{{ immediateVal || '—' }}</span>
          </div>
          <div class="debounce-item">
            <span class="debounce-label">防抖值</span>
            <span class="debounce-value debounce-value--debounced">{{ debouncedVal || '—' }}</span>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { MkTextInput } from './index'

const basicVal = ref('')
const limitCount = ref(0)

function onUpdate(label: string, value: string) {
  if (label === '限制') {
    limitCount.value = value.length
  }
  if (label === '基础') {
    basicVal.value = value
  }
}

// ---- 防抖效果演示 ----
const debouncedVal = ref('')
const immediateVal = ref('')

function onImmediateUpdate(value: string) {
  immediateVal.value = value
}

function onDebounceUpdate(value: string) {
  debouncedVal.value = value
}
</script>

<style lang="scss" scoped>
.demo-container {
  max-width: 900px;
  margin: 0 auto;
  padding: 40px 24px;
  font-family: 'PingFang SC', 'Microsoft YaHei', sans-serif;
}

h1 {
  font-size: 28px;
  color: #3D3A33;
  margin-bottom: 32px;
  padding-bottom: 16px;
  border-bottom: 2px solid #EAE6DF;
}

.demo-section {
  margin-bottom: 36px;

  h2 {
    font-size: 16px;
    color: #635E54;
    margin-bottom: 16px;
    font-weight: 600;
  }
}

.demo-hint {
  font-size: 13px;
  color: #8C8679;
  margin-bottom: 12px;
  line-height: 1.5;
}

.demo-feedback {
  margin-top: 10px;
  padding: 6px 12px;
  background: #F9F7F2;
  border-radius: 4px;
  color: #5A8F6E;
  font-size: 13px;
  display: inline-block;
}

.demo-counter {
  margin-top: 8px;
  font-size: 12px;
  color: #8C8679;
}

.input-row {
  display: flex;
  gap: 24px;
  flex-wrap: wrap;
}

.input-col {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.input-label {
  font-size: 12px;
  color: #8C8679;
  font-weight: 500;
}

// ---- 防抖演示面板 ----
.debounce-demo {
  display: flex;
  gap: 24px;
  align-items: flex-start;
}

.debounce-panel {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 200px;
}

.debounce-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.debounce-label {
  font-size: 13px;
  color: #8C8679;
  min-width: 48px;
}

.debounce-value {
  font-size: 14px;
  color: #3D3A33;
  padding: 4px 10px;
  background: #EAE6DF;
  border-radius: 4px;
  min-width: 80px;
  transition: background 0.15s ease;

  &--debounced {
    background: rgba(#5A8F6E, 0.1);
    color: #5A8F6E;
    font-weight: 600;
  }
}
</style>
