<template>
  <div class="demo-container">
    <h1>MkButton 组件演示</h1>

    <!-- ==================== 基础类型 + 风格 ==================== -->
    <section class="demo-section">
      <h2>基础类型 &times; 实心风格 (base)</h2>
      <div class="demo-row">
        <MkButton type="primary">primary</MkButton>
        <MkButton type="success">success</MkButton>
        <MkButton type="danger">danger</MkButton>
        <MkButton type="warning">warning</MkButton>
        <MkButton type="info">info</MkButton>
        <MkButton type="default">default</MkButton>
      </div>
    </section>

    <!-- ==================== outline 描边 ==================== -->
    <section class="demo-section">
      <h2>描边风格 (outline)</h2>
      <div class="demo-row">
        <MkButton type="primary" variant="outline">primary</MkButton>
        <MkButton type="success" variant="outline">success</MkButton>
        <MkButton type="danger" variant="outline">danger</MkButton>
        <MkButton type="warning" variant="outline">warning</MkButton>
        <MkButton type="info" variant="outline">info</MkButton>
        <MkButton type="default" variant="outline">default</MkButton>
      </div>
    </section>

    <!-- ==================== text 纯文字 ==================== -->
    <section class="demo-section">
      <h2>纯文字风格 (text)</h2>
      <div class="demo-row">
        <MkButton type="primary" variant="text">primary</MkButton>
        <MkButton type="success" variant="text">success</MkButton>
        <MkButton type="danger" variant="text">danger</MkButton>
        <MkButton type="warning" variant="text">warning</MkButton>
        <MkButton type="info" variant="text">info</MkButton>
        <MkButton type="default" variant="text">default</MkButton>
      </div>
    </section>

    <!-- ==================== dashed / dotted ==================== -->
    <section class="demo-section">
      <h2>虚线 (dashed) & 点状 (dotted) 风格</h2>
      <div class="demo-row">
        <MkButton type="primary" variant="dashed">primary dashed</MkButton>
        <MkButton type="warning" variant="dashed">warning dashed</MkButton>
        <MkButton type="danger" variant="dotted">danger dotted</MkButton>
        <MkButton type="info" variant="dotted">info dotted</MkButton>
      </div>
    </section>

    <!-- ==================== 尺寸 ==================== -->
    <section class="demo-section">
      <h2>尺寸 (size)</h2>
      <div class="demo-row">
        <MkButton type="primary" size="small">small</MkButton>
        <MkButton type="primary" size="medium">medium</MkButton>
        <MkButton type="primary" size="large">large</MkButton>
      </div>
      <div class="demo-row" style="margin-top:12px">
        <MkButton type="default" variant="outline" size="small">small</MkButton>
        <MkButton type="default" variant="outline" size="medium">medium</MkButton>
        <MkButton type="default" variant="outline" size="large">large</MkButton>
      </div>
    </section>

    <!-- ==================== 形状 ==================== -->
    <section class="demo-section">
      <h2>形状 (shape)</h2>
      <div class="demo-row">
        <MkButton type="primary" shape="rectangle">rectangle</MkButton>
        <MkButton type="primary" shape="round">round</MkButton>
        <MkButton type="primary" shape="square">square</MkButton>
        <MkButton type="primary" shape="circle">○</MkButton>
      </div>
      <div class="demo-row" style="margin-top:12px">
        <MkButton type="success" shape="circle" size="small">✓</MkButton>
        <MkButton type="warning" shape="circle" size="medium">!</MkButton>
        <MkButton type="danger" shape="circle" size="large">✕</MkButton>
      </div>
    </section>

    <!-- ==================== 幽灵按钮 ==================== -->
    <section class="demo-section demo-ghost-bg">
      <h2>幽灵按钮 (ghost) — 深色背景</h2>
      <div class="demo-row">
        <MkButton type="primary" ghost>primary ghost</MkButton>
        <MkButton type="success" ghost>success ghost</MkButton>
        <MkButton type="warning" ghost>warning ghost</MkButton>
      </div>
      <div class="demo-row" style="margin-top:12px">
        <MkButton type="primary" variant="outline" ghost>outline ghost</MkButton>
        <MkButton type="success" variant="dashed" ghost>dashed ghost</MkButton>
        <MkButton type="warning" variant="text" ghost>text ghost</MkButton>
      </div>
    </section>

    <!-- ==================== 禁用 ==================== -->
    <section class="demo-section">
      <h2>禁用状态 (disabled)</h2>
      <div class="demo-row">
        <MkButton type="primary" disabled>primary</MkButton>
        <MkButton type="success" disabled>success</MkButton>
        <MkButton type="danger" disabled>danger</MkButton>
        <MkButton type="default" variant="outline" disabled>default outline</MkButton>
        <MkButton type="primary" variant="text" disabled>primary text</MkButton>
      </div>
    </section>

    <!-- ==================== 块级 ==================== -->
    <section class="demo-section">
      <h2>块级按钮 (block)</h2>
      <MkButton type="primary" block>block 按钮 — 撑满父容器宽度</MkButton>
      <div style="margin-top:12px; display:flex; gap:12px;">
        <MkButton type="success" block style="flex:1">flex 1</MkButton>
        <MkButton type="warning" block style="flex:1">flex 1</MkButton>
      </div>
    </section>

    <!-- ==================== 点击事件 ==================== -->
    <section class="demo-section">
      <h2>点击事件</h2>
      <div class="demo-row">
        <MkButton type="primary" @click="onClick('primary 被点击')">点击我</MkButton>
        <MkButton type="danger" disabled @click="onClick('不会触发')">disabled 不触发</MkButton>
      </div>
      <p v-if="clickMsg" class="click-msg"> {{ clickMsg }}</p>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { MkButton } from './index'

const clickMsg = ref('')

function onClick(msg: string) {
  clickMsg.value = msg
  setTimeout(() => { clickMsg.value = '' }, 2000)
}
</script>

<style lang="scss" scoped>
.demo-container {
  max-width: 960px;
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
  gap: 12px;
}

.demo-ghost-bg {
  padding: 24px;
  background: #3D3A33;
  border-radius: 8px;

  h2 {
    color: #D9D4CB;
  }
}

.click-msg {
  margin-top: 12px;
  padding: 8px 16px;
  background: #F9F7F2;
  border-radius: 4px;
  color: #5A8F6E;
  font-size: 14px;
}
</style>
