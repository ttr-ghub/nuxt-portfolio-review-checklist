<script setup lang="ts">
import { computed } from 'vue'
import { useProjects } from '~/composables/useProjects'

const { projects, isLoaded, getProgress } = useProjects()

useHead({
  title: 'ダッシュボード'
})

// 登録プロジェクト数
const totalProjects = computed(() => projects.value.length)

// 全体の平均進捗率
const averageProgress = computed(() => {
  if (projects.value.length === 0) return 0
  const sum = projects.value.reduce((acc, p) => acc + getProgress(p), 0)
  return Math.round(sum / projects.value.length)
})

// 最近更新したプロジェクト一覧 (最大3件)
const recentlyUpdatedProjects = computed(() => {
  return [...projects.value]
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .slice(0, 3)
})
</script>

<template>
  <div class="container dashboard-page">
    <section class="hero-section">
      <h1 class="hero-title">🛡️ Portfolio Review Checklist</h1>
      <p class="hero-subtitle">
        GitHubに個人開発やポートフォリオを公開する前に、不要な情報（APIキー、個人情報、不要なファイルなど）が含まれていないかを確認するためのセルフチェックリスト管理ツールです。
      </p>
    </section>

    <!-- Loading State -->
    <div v-if="!isLoaded" class="loading-state">
      読み込み中...
    </div>

    <template v-else>
      <!-- Stats Grid -->
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon">📁</div>
          <div class="stat-content">
            <span class="stat-label">登録プロジェクト数</span>
            <span class="stat-value">{{ totalProjects }}</span>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">📈</div>
          <div class="stat-content">
            <span class="stat-label">全体の平均進捗率</span>
            <span class="stat-value">{{ averageProgress }}%</span>
          </div>
        </div>
      </div>

      <!-- Quick Actions -->
      <div class="actions-section">
        <NuxtLink to="/projects/new" class="btn btn-primary">
          ➕ 新規プロジェクト作成
        </NuxtLink>
        <NuxtLink to="/projects" class="btn btn-secondary">
          📂 プロジェクト一覧を見る
        </NuxtLink>
      </div>

      <!-- Recently Updated Projects -->
      <div class="recent-projects-section">
        <h2 class="section-title">最近更新したプロジェクト</h2>
        
        <div v-if="recentlyUpdatedProjects.length === 0" class="empty-state">
          <p>登録されているプロジェクトはありません。</p>
          <p class="empty-hint">「新規プロジェクト作成」ボタンから、チェックリストを管理するプロジェクトを追加してください。</p>
        </div>
        
        <div v-else class="projects-grid">
          <ProjectCard 
            v-for="project in recentlyUpdatedProjects" 
            :key="project.id" 
            :project="project" 
            :progress="getProgress(project)"
          />
        </div>
      </div>
    </template>
  </div>
</template>

<style scoped>
.dashboard-page {
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
}

.hero-section {
  text-align: center;
  padding: 2.5rem 1.5rem;
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
}

.hero-title {
  font-size: 2rem;
  margin-bottom: 1rem;
}

.hero-subtitle {
  color: var(--text-secondary);
  max-width: 700px;
  margin: 0 auto;
  font-size: 1rem;
  line-height: 1.6;
}

.loading-state {
  text-align: center;
  color: var(--text-muted);
  padding: 3rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1.5rem;
}

.stat-card {
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.stat-icon {
  font-size: 2.5rem;
  background-color: var(--bg-tertiary);
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-md);
}

.stat-content {
  display: flex;
  flex-direction: column;
}

.stat-label {
  font-size: 0.85rem;
  color: var(--text-secondary);
  font-weight: 500;
}

.stat-value {
  font-size: 1.75rem;
  font-weight: 700;
  color: var(--text-primary);
}

.actions-section {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.recent-projects-section {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.section-title {
  font-size: 1.25rem;
  font-weight: 600;
  border-left: 4px solid var(--accent);
  padding-left: 0.75rem;
}

.empty-state {
  text-align: center;
  padding: 3rem 1.5rem;
  background-color: var(--bg-secondary);
  border: 1px dotted var(--border-color);
  border-radius: var(--radius-lg);
  color: var(--text-secondary);
}

.empty-hint {
  font-size: 0.85rem;
  color: var(--text-muted);
  margin-top: 0.5rem;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
}
</style>
