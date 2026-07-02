<template>
  <div class="demo-container">
    <h1>MkSwitch 开关组件演示</h1>

    <!-- ==================== 基础用法 ==================== -->
    <section class="demo-section">
      <h2>基础用法</h2>
      <div class="demo-row">
        <MkSwitch />
        <MkSwitch :checked="true" />
      </div>
    </section>

    <!-- ==================== 尺寸 ==================== -->
    <section class="demo-section">
      <h2>尺寸 (size)</h2>
      <div class="demo-row">
        <MkSwitch size="small" :checked="true" label />
        <MkSwitch size="medium" :checked="true" label />
        <MkSwitch size="large" :checked="true" label />
      </div>
      <div class="demo-row" style="margin-top:12px">
        <MkSwitch size="small" label />
        <MkSwitch size="medium" label />
        <MkSwitch size="large" label />
      </div>
    </section>

    <!-- ==================== 自定义 label ==================== -->
    <section class="demo-section">
      <h2>自定义 label 文本</h2>
      <div class="demo-row">
        <MkSwitch label-true="开" label-false="关" :checked="false" />
        <MkSwitch label-true="开" label-false="关" :checked="true" />
        <MkSwitch label-true="ON" label-false="OFF" />
        <MkSwitch label-true="显示" label-false="隐藏" :checked="true" />
      </div>
    </section>

    <!-- ==================== 隐藏 label ==================== -->
    <section class="demo-section">
      <h2>隐藏 label (label=false)</h2>
      <div class="demo-row">
        <MkSwitch :label="false" />
        <MkSwitch :label="false" :checked="true" />
        <MkSwitch :label="false" size="small" :checked="true" />
        <MkSwitch :label="false" size="large" />
      </div>
    </section>

    <!-- ==================== 禁用 ==================== -->
    <section class="demo-section">
      <h2>禁用状态 (disabled)</h2>
      <div class="demo-row">
        <MkSwitch disabled />
        <MkSwitch disabled :checked="true" />
        <MkSwitch disabled label-true="开" label-false="关" :checked="true" />
        <MkSwitch disabled size="large" :label="false" />
      </div>
    </section>

    <!-- ==================== 事件监听 ==================== -->
    <section class="demo-section">
      <h2>事件监听</h2>
      <div class="demo-row">
        <MkSwitch
          :checked="eventChecked"
          label-true="开" label-false="关"
          @change-to-true="onChangeToTrue"
          @change-to-false="onChangeToFalse"
        />
      </div>
      <p v-if="eventMsg" class="event-msg">{{ eventMsg }}</p>
    </section>

    <!-- ==================== 组合使用 ==================== -->
    <section class="demo-section">
      <h2>组合使用</h2>
      <div class="combo-list">
        <div class="combo-item">
          <span class="combo-label">通知开关</span>
          <MkSwitch :checked="true" label-true="开" label-false="关" />
        </div>
        <div class="combo-item">
          <span class="combo-label">暗色模式</span>
          <MkSwitch :label="false" />
        </div>
        <div class="combo-item">
          <span class="combo-label">自动播放</span>
          <MkSwitch :checked="true" size="small" label-true="" label-false="" :label="false" />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { MkSwitch } from './index'

const eventChecked = ref(false)
const eventMsg = ref('')

function onChangeToTrue() {
  eventChecked.value = true
  eventMsg.value = 'changeToTrue 触发 — 开关已打开'
  setTimeout(() => { eventMsg.value = '' }, 2000)
}

function onChangeToFalse() {
  eventChecked.value = false
  eventMsg.value = 'changeToFalse 触发 — 开关已关闭'
  setTimeout(() => { eventMsg.value = '' }, 2000)
}
</script>

<style lang="scss" scoped>
.demo-container {
  max-width: 800px;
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

.demo-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
}

.event-msg {
  margin-top: 12px;
  padding: 8px 16px;
  background: #F9F7F2;
  border-radius: 4px;
  color: #5A8F6E;
  font-size: 14px;
}

.combo-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.combo-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: #F9F7F2;
  border-radius: 8px;
  max-width: 360px;
}

.combo-label {
  font-size: 14px;
  color: #635E54;
}
</style>
