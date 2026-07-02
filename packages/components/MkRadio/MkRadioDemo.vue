<template>
  <div class="demo-container">
    <h1>MkRadio 单选框组件演示</h1>

    <!-- ==================== 基础用法 ==================== -->
    <section class="demo-section">
      <h2>基础用法</h2>
      <div class="demo-row">
        <MkRadio :checked="false" label="未选中" />
        <MkRadio :checked="true" label="已选中" />
      </div>
    </section>

    <!-- ==================== 形状：圆形 / 方形 ==================== -->
    <section class="demo-section">
      <h2>形状 (shape)</h2>
      <div class="demo-row">
        <MkRadio shape="circle" :checked="true" label="圆形 circle" />
        <MkRadio shape="square" :checked="true" label="方形 square" />
      </div>
    </section>

    <!-- ==================== 尺寸 ==================== -->
    <section class="demo-section">
      <h2>尺寸 (size)</h2>
      <div class="demo-row">
        <MkRadio size="small" :checked="true" label="small" />
        <MkRadio size="medium" :checked="true" label="medium" />
        <MkRadio size="large" :checked="true" label="large" />
      </div>
      <div class="demo-row" style="margin-top: 12px">
        <MkRadio size="small" label="small" />
        <MkRadio size="medium" label="medium" />
        <MkRadio size="large" label="large" />
      </div>
    </section>

    <!-- ==================== 禁用 ==================== -->
    <section class="demo-section">
      <h2>禁用状态 (disabled)</h2>
      <div class="demo-row">
        <MkRadio disabled label="禁用-未选中" />
        <MkRadio disabled :checked="true" label="禁用-已选中" />
      </div>
    </section>

    <!-- ==================== 插槽自定义 ==================== -->
    <section class="demo-section">
      <h2>默认插槽 — 自定义 label</h2>
      <div class="demo-row">
        <MkRadio :checked="true" label="">
          <span style="color:#5A8F6E;font-weight:600;">自定义插槽内容</span>
        </MkRadio>
      </div>
    </section>

    <!-- ==================== Radio Group ==================== -->
    <section class="demo-section">
      <h2>RadioGroup 单选框组</h2>
      <p class="demo-hint">当前选中值：{{ selectedValue }}</p>
      <MkRadioGroup v-model="selectedValue">
        <MkRadio :value="1" label="选项一：草木绿" />
        <MkRadio :value="2" label="选项二：嫩苔绿" />
        <MkRadio :value="3" label="选项三：雾青" />
      </MkRadioGroup>
    </section>

    <!-- ==================== Radio Group 含禁用项 ==================== -->
    <section class="demo-section">
      <h2>RadioGroup — 含禁用项</h2>
      <p class="demo-hint">当前选中值：{{ selectedValue2 }}</p>
      <MkRadioGroup v-model="selectedValue2">
        <MkRadio :value="1" label="开放选项" />
        <MkRadio :value="2" label="禁用选项" disabled />
        <MkRadio :value="3" label="开放选项" />
      </MkRadioGroup>
    </section>

    <!-- ==================== 事件监听 ==================== -->
    <section class="demo-section">
      <h2>独立 Radio — change 事件</h2>
      <div class="demo-row">
        <MkRadio :checked="standaloneChecked" label="点击触发 change" @change="onRadioChange" />
      </div>
      <p v-if="changeMsg" class="event-msg">{{ changeMsg }}</p>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { MkRadio, MkRadioGroup } from './index'

const selectedValue = ref(1)
const selectedValue2 = ref(1)

const standaloneChecked = ref(false)
const changeMsg = ref('')

function onRadioChange(_e: Event) {
  standaloneChecked.value = !standaloneChecked.value
  changeMsg.value = `change 事件触发 → checked 切换为 ${standaloneChecked.value}`
  setTimeout(() => { changeMsg.value = '' }, 2000)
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

.demo-hint {
  font-size: 13px;
  color: #8C8679;
  margin-bottom: 12px;
}

.demo-hint + .mk-radio-group {
  margin-top: 0;
}

.event-msg {
  margin-top: 12px;
  padding: 8px 16px;
  background: #F9F7F2;
  border-radius: 4px;
  color: #5A8F6E;
  font-size: 14px;
}
</style>
