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
import MkButtonDemo from '../packages/components/MkButton/MkButtonDemo.vue'
import MkCardDemo from '../packages/components/MkCard/MkCardDemo.vue'
import MkRadioDemo from '../packages/components/MkRadio/MkRadioDemo.vue'
import MkSwitchDemo from '../packages/components/MkSwitch/MkSwitchDemo.vue'
import MkTextInputDemo from '../packages/components/MkTextInput/MkTextInputDemo.vue'
import MkNumberInputDemo from '../packages/components/MkNumberInput/MkNumberInputDemo.vue'
const components = [
  { name: 'MkButton',      label: '按钮' },
  { name: 'MkCard',        label: '卡片' },
  { name: 'MkRadio',       label: '单选框' },
  { name: 'MkSwitch',      label: '开关'},
  { name: 'MkTextInput',   label: '文本输入框' },
  { name: 'MkNumberInput', label: '数字输入框'},
]

const demoMap: Record<string, any> = {
  MkButton:      MkButtonDemo,
  MkCard:        MkCardDemo,
  MkRadio:       MkRadioDemo,
  MkSwitch:      MkSwitchDemo,
  MkTextInput:   MkTextInputDemo,
  MkNumberInput: MkNumberInputDemo,
}

const current = ref(components[0].name)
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
