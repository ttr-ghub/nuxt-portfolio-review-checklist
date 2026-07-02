<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProjects } from '~/composables/useProjects'

const route = useRoute()
const router = useRouter()
const { getProject, toggleChecklistItem, deleteProject, getProgress, isLoaded } = useProjects()

const projectId = computed(() => route.params.id as string)
const project = computed(() => getProject(projectId.value))
const progress = computed(() => project.value ? getProgress(project.value) : 0)

useHead({
  title: computed(() => project.value ? `${project.value.name} のチェックリスト` : 'プロジェクト詳細')
})

const handleDelete = () => {
  if (confirm('このプロジェクトを削除してもよろしいですか？この操作は取り消せません。')) {
    deleteProject(projectId.value)
    router.push('/projects')
  }
}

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
  <div class="container project-detail-page">
    <!-- Loading State -->
    <div v-if="!isLoaded" class="loading-state">
      読み込み中...
    </div>

    <!-- Project Not Found -->
    <div v-else-if="!project" class="error-state">
      <h2>⚠️ プロジェクトが見つかりません</h2>
      <p>指定されたプロジェクトは存在しないか、既に削除されています。</p>
      <NuxtLink to="/projects" class="btn btn-primary">
        プロジェクト一覧へ戻る
      </NuxtLink>
    </div>

    <!-- Project Details -->
    <template v-else>
      <div class="detail-header">
        <NuxtLink to="/projects" class="back-link">
          &larr; プロジェクト一覧へ戻る
        </NuxtLink>
        <div class="header-main">
          <div class="title-area">
            <h1 class="project-title">{{ project.name }}</h1>
            <p v-if="project.githubUrl" class="project-github">
              🔗 <a :href="project.githubUrl" target="_blank" rel="noopener noreferrer">{{ project.githubUrl }}</a>
            </p>
          </div>
          <button @click="handleDelete" class="btn btn-danger btn-delete">
            🗑️ 削除
          </button>
        </div>
      </div>

      <div class="info-grid">
        <div class="info-card desc-card">
          <h3 class="card-title">説明</h3>
          <p class="desc-text">{{ project.description }}</p>
        </div>
        
        <div v-if="project.memo" class="info-card memo-card">
          <h3 class="card-title">メモ</h3>
          <p class="memo-text">{{ project.memo }}</p>
        </div>

        <div class="info-card meta-card">
          <div class="meta-item">
            <span class="meta-label">最終更新日時:</span>
            <span class="meta-value">{{ formatDate(project.updatedAt) }}</span>
          </div>
          <div class="meta-item">
            <span class="meta-label">作成日時:</span>
            <span class="meta-value">{{ formatDate(project.createdAt) }}</span>
          </div>
        </div>
      </div>

      <!-- Checklist Section -->
      <section class="checklist-section">
        <div class="section-header">
          <h2 class="section-title">🛡️ 公開前チェックリスト</h2>
          <div class="progress-wrap">
            <span class="progress-val">{{ progress }}% 完了</span>
            <ProgressBar :value="progress" height="12px" />
          </div>
        </div>

        <div class="checklist-container">
          <ChecklistItem 
            v-for="item in project.checklist" 
            :key="item.id" 
            :item="item" 
            @toggle="toggleChecklistItem(project.id, item.id)"
          />
        </div>
      </section>

      <!-- Markdown Output Section -->
      <section class="output-section">
        <h2 class="section-title">📋 検査結果のエクスポート</h2>
        <p class="section-subtitle">チェックした内容をMarkdownとして出力します。</p>
        <MarkdownOutput :project="project" :progress="progress" />
      </section>
    </template>
  </div>
</template>

<style scoped>
.project-detail-page {
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
}

.loading-state,
.error-state {
  text-align: center;
  padding: 4rem 1.5rem;
  color: var(--text-secondary);
}

.error-state h2 {
  margin-bottom: 1rem;
}

.error-state p {
  margin-bottom: 1.5rem;
}

.detail-header {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  border-bottom: 1px solid var(--border-color);
  padding-bottom: 1.5rem;
}

.back-link {
  font-size: 0.9rem;
  color: var(--text-secondary);
  align-self: flex-start;
}

.back-link:hover {
  color: var(--accent);
}

.header-main {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1.5rem;
}

.title-area {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.project-title {
  font-size: 1.85rem;
  font-weight: 700;
  word-break: break-word;
}

.project-github {
  font-size: 0.95rem;
  word-break: break-all;
}

.btn-delete {
  padding: 0.5rem 1rem;
  font-size: 0.85rem;
}

.info-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

@media (min-width: 768px) {
  .info-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .meta-card {
    grid-column: span 2;
  }
}

.info-card {
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.card-title {
  font-size: 0.95rem;
  color: var(--text-muted);
  font-weight: 500;
  text-transform: uppercase;
}

.desc-text, .memo-text {
  font-size: 0.95rem;
  color: var(--text-primary);
  line-height: 1.6;
  white-space: pre-wrap;
  word-break: break-word;
}

.meta-card {
  flex-direction: row;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1.5rem;
  padding: 1rem 1.5rem;
}

.meta-item {
  display: flex;
  gap: 0.5rem;
  font-size: 0.85rem;
}

.meta-label {
  color: var(--text-muted);
}

.meta-value {
  color: var(--text-secondary);
  font-weight: 500;
}

.checklist-section,
.output-section {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}

.section-title {
  font-size: 1.35rem;
  font-weight: 600;
}

.section-subtitle {
  color: var(--text-secondary);
  font-size: 0.9rem;
  margin-top: -0.75rem;
}

.progress-wrap {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  width: 250px;
}

.progress-val {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text-secondary);
  align-self: flex-end;
}

.checklist-container {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}
</style>
