<template>
  <div class="demo-container">
    <h1>MkCard 卡片组件演示</h1>

    <!-- ==================== 基础卡片 ==================== -->
    <section class="demo-section">
      <h2>基础卡片</h2>
      <MkCard
        title="卡片标题"
        :contents="['这是卡片的第一段内容。', '这是卡片的第二段内容。']"
        footer="底部信息"
      />
    </section>

    <!-- ==================== 尺寸 ==================== -->
    <section class="demo-section">
      <h2>尺寸 (size)</h2>
      <div class="card-grid">
        <MkCard
          size="small"
          title="小卡片"
          :contents="['小尺寸卡片的内容。']"
          footer="small"
        />
        <MkCard
          size="medium"
          title="中卡片"
          :contents="['中尺寸卡片的内容。']"
          footer="medium"
        />
        <MkCard
          size="large"
          title="大卡片"
          :contents="['大尺寸卡片的内容。']"
          footer="large"
        />
      </div>
    </section>

    <!-- ==================== 无边框 / 有边框 ==================== -->
    <section class="demo-section">
      <h2>边框 (border)</h2>
      <div class="card-grid">
        <MkCard
          title="有边框"
          :contents="['border=true（默认）']"
        />
        <MkCard
          title="无边框"
          :border="false"
          :contents="['border=false，使用阴影效果']"
        />
      </div>
    </section>

    <!-- ==================== 分割线 ==================== -->
    <section class="demo-section">
      <h2>分割线 (hr)</h2>
      <MkCard
        title="标题与正文之间有分割线"
        hr
        :contents="['hr=true 时，标题下方显示虚线分割线。']"
      />
    </section>

    <!-- ==================== 标题对齐 ==================== -->
    <section class="demo-section">
      <h2>标题对齐 (align)</h2>
      <div class="card-grid">
        <MkCard
          title="左对齐"
          align="left"
          :contents="['align=left（默认）']"
        />
        <MkCard
          title="居中"
          align="center"
          :contents="['align=center']"
        />
        <MkCard
          title="右对齐"
          align="right"
          :contents="['align=right']"
        />
      </div>
    </section>

    <!-- ==================== 插槽用法 ==================== -->
    <section class="demo-section">
      <h2>插槽 (slots) — 自定义内容</h2>
      <MkCard title="自定义插槽内容" hr>
        <template #header>
          <span style="color:#5A8F6E;">🌿 自定义标题（header 插槽）</span>
        </template>

        <div class="custom-body">
          <p><strong>默认插槽</strong>：这里使用了默认插槽来放置任意内容，而非 contents 属性。</p>
          <p>适合放置表单、列表、图表等复杂内容。</p>
        </div>

        <template #footer>
          <span style="color:#C99E68;">🕐 自定义底部（footer 插槽）</span>
        </template>
      </MkCard>
    </section>

    <!-- ==================== 纯内容（无标题无底部） ==================== -->
    <section class="demo-section">
      <h2>极简卡片</h2>
      <MkCard
        title=""
        :contents="['这是一张没有标题和底部的极简卡片，只有内容区域。']"
      />
    </section>

    <!-- ==================== 组合示例 ==================== -->
    <section class="demo-section">
      <h2>组合示例 — 个人资料卡片</h2>
      <MkCard
        :border="false"
        size="large"
      >
        <template #header>
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="width:48px;height:48px;border-radius:50%;background:#5A8F6E;display:flex;align-items:center;justify-content:center;color:#fff;font-size:20px;">M</div>
            <div>
              <div style="font-weight:600;color:#3D3A33;">moka-ui</div>
              <div style="font-size:13px;color:#8C8679;font-weight:400;">森系 Vue3 组件库</div>
            </div>
          </div>
        </template>

        <p>基于 Vue3 + TypeScript + SCSS 构建的森系风格 UI 组件库。</p>
        <p>采用草木绿、嫩苔绿、暖土橙等自然色彩体系，为用户带来温暖舒适的视觉体验。</p>

        <template #footer>
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span>📦 v0.0.0</span>
            <span style="color:#5A8F6E;cursor:pointer;">查看详情 →</span>
          </div>
        </template>
      </MkCard>
    </section>
  </div>
</template>

<script setup lang="ts">
import { MkCard } from './index'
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

.card-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.custom-body {
  p {
    margin: 0 0 8px 0;
  }
}
</style>
