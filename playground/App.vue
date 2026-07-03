<template>
  <div class="playground">
    <aside class="playground__sidebar">
      <h2 class="playground__title">Moka-UI</h2>
      <ul class="playground__nav">
        <li
          v-for="item in components"
          :key="item.name"
          :class="{ 'playground__nav-item--active': current === item.name }"
          class="playground__nav-item"
          @click="current = item.name"
        >
          {{ item.label }}
          <span class="playground__nav-badge">{{ item.name }}</span>
        </li>
      </ul>
    </aside>
    <main class="playground__main">
      <component :is="demoMap[current]" :key="current" />
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// 1. 批量导入所有 Demo 组件（匹配 MkxxxDemo.vue 格式）
const demoModules = import.meta.glob('../packages/components/**/*Demo.vue', { eager: true })

// 2. 定义组件名称与中文标签的映射（仅需维护这个映射表，新增组件时只加这一行）
const componentLabelMap = {
  MkButton: '按钮',
  MkCard: '卡片',
  MkColorPicker: '颜色选择器',
  MkRadio: '单选框',
  MkSlider: '滑动选择器',
  MkSwitch: '开关',
  MkTextInput: '文本输入框',
  MkNumberInput: '数字输入框',
  // 新增组件时，只需要在这里加一行，比如：
  // MkDialog: '对话框',
}

// 3. 自动生成 components 数组和 demoMap 映射表
const components = Object.keys(componentLabelMap).map(name => ({
  name,
  label: componentLabelMap[name as keyof typeof componentLabelMap]
}))

const demoMap: Record<string, any> = {}
for (const path in demoModules) {
  // 从文件路径中提取组件名（比如从 MkButtonDemo.vue 中提取 MkButton）
  const match = path.match(/Mk(\w+)Demo\.vue/)
  if (match) {
    const componentName = `Mk${match[1]}`
    demoMap[componentName] = (demoModules[path] as { default: any }).default
  }
}

const current = ref(components[0]?.name || '')
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html, body, #app {
  height: 100%;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background: #f5f7f6;
  color: #2c3e3a;
}
</style>

<style scoped>
.playground {
  display: flex;
  height: 100vh;
}

.playground__sidebar {
  width: 220px;
  background: #2c3e3a;
  color: #fff;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
}

.playground__title {
  padding: 20px 20px 16px;
  font-size: 20px;
  font-weight: 600;
  letter-spacing: 0.5px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.playground__nav {
  list-style: none;
  padding: 8px 0;
  overflow-y: auto;
}

.playground__nav-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 20px;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.2s;
  border-left: 3px solid transparent;
}

.playground__nav-item:hover {
  background: rgba(255, 255, 255, 0.06);
}

.playground__nav-item--active {
  background: rgba(90, 143, 110, 0.35);
  border-left-color: #7eb896;
}

.playground__nav-badge {
  font-size: 11px;
  opacity: 0.5;
  font-family: monospace;
}

.playground__main {
  flex: 1;
  overflow-y: auto;
  padding: 24px;
}
</style>
