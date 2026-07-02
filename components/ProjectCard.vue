<script setup lang="ts">
import type { Project } from '~/types/project'

interface Props {
  project: Project
  progress: number
}

defineProps<Props>()

const formatDate = (isoString: string) => {
  const date = new Date(isoString)
  return date.toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  })
}
</script>

<template>
  <div class="project-card">
    <div class="card-header">
      <h3 class="project-name">{{ project.name }}</h3>
      <span class="updated-at" title="最終更新日">
        📅 {{ formatDate(project.updatedAt) }}
      </span>
    </div>
    <p class="project-desc">{{ project.description || '説明はありません。' }}</p>
    
    <div class="card-footer">
      <div class="progress-section">
        <span class="progress-label">進捗状況</span>
        <ProgressBar :value="progress" show-text />
      </div>
      <NuxtLink :to="`/projects/${project.id}`" class="btn btn-secondary card-link">
        詳細を見る
      </NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.project-card {
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  transition: transform var(--transition-fast), border-color var(--transition-fast), box-shadow var(--transition-fast);
}

.project-card:hover {
  transform: translateY(-2px);
  border-color: var(--accent);
  box-shadow: var(--shadow-lg);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
}

.project-name {
  font-size: 1.15rem;
  font-weight: 600;
  color: var(--text-primary);
  word-break: break-word;
}

.updated-at {
  font-size: 0.75rem;
  color: var(--text-muted);
  white-space: nowrap;
}

.project-desc {
  font-size: 0.9rem;
  color: var(--text-secondary);
  line-height: 1.6;
  flex: 1;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  word-break: break-word;
}

.card-footer {
  display: flex;
  align-items: flex-end;
  gap: 1.5rem;
  margin-top: 0.5rem;
}

.progress-section {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.progress-label {
  font-size: 0.75rem;
  font-weight: 500;
  color: var(--text-muted);
}

.card-link {
  flex-shrink: 0;
  padding: 0.5rem 1rem;
  font-size: 0.8rem;
}
</style>
