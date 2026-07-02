<script setup lang="ts">
import { ref, computed } from 'vue'
import { useProjects } from '~/composables/useProjects'

const { projects, isLoaded, getProgress } = useProjects()

useHead({
  title: 'プロジェクト一覧'
})

const searchQuery = ref('')

const filteredProjects = computed(() => {
  if (!searchQuery.value.trim()) {
    return projects.value
  }
  const query = searchQuery.value.toLowerCase().trim()
  return projects.value.filter(p => 
    p.name.toLowerCase().includes(query) || 
    (p.description && p.description.toLowerCase().includes(query))
  )
})
</script>

<template>
  <div class="container projects-page">
    <div class="page-header">
      <div class="header-title-section">
        <h1 class="page-title">📂 プロジェクト一覧</h1>
        <p class="page-subtitle">管理しているすべてのプロジェクトチェックリストです。</p>
      </div>
      <NuxtLink to="/projects/new" class="btn btn-primary btn-new-project">
        ➕ 新規プロジェクト作成
      </NuxtLink>
    </div>

    <!-- Loading State -->
    <div v-if="!isLoaded" class="loading-state">
      読み込み中...
    </div>

    <template v-else>
      <!-- Search Filter -->
      <div class="search-bar" v-if="projects.length > 0">
        <input 
          type="text" 
          v-model="searchQuery" 
          placeholder="🔍 プロジェクト名または説明で検索..." 
          class="form-control search-input"
        />
      </div>

      <!-- Projects Grid -->
      <div v-if="filteredProjects.length === 0" class="empty-state">
        <p v-if="projects.length === 0">登録されているプロジェクトはありません。</p>
        <p v-else>検索条件に一致するプロジェクトがありませんでした。</p>
        <NuxtLink v-if="projects.length === 0" to="/projects/new" class="btn btn-primary inline-btn">
          最初のプロジェクトを作成する
        </NuxtLink>
      </div>

      <div v-else class="projects-grid">
        <ProjectCard 
          v-for="project in filteredProjects" 
          :key="project.id" 
          :project="project" 
          :progress="getProgress(project)"
        />
      </div>
    </template>
  </div>
</template>

<style scoped>
.projects-page {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1.5rem;
}

.page-title {
  font-size: 1.75rem;
  margin-bottom: 0.25rem;
}

.page-subtitle {
  color: var(--text-secondary);
  font-size: 0.95rem;
}

.btn-new-project {
  white-space: nowrap;
}

.search-bar {
  max-width: 500px;
  width: 100%;
}

.search-input {
  background-color: var(--bg-secondary);
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
}

.empty-state {
  text-align: center;
  padding: 4rem 1.5rem;
  background-color: var(--bg-secondary);
  border: 1px dotted var(--border-color);
  border-radius: var(--radius-lg);
  color: var(--text-secondary);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.inline-btn {
  margin-top: 0.5rem;
}

.loading-state {
  text-align: center;
  color: var(--text-muted);
  padding: 3rem;
}
</style>
