<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useProjects } from '~/composables/useProjects'

const router = useRouter()
const { createProject } = useProjects()

useHead({
  title: '新規プロジェクト作成'
})

const name = ref('')
const description = ref('')
const githubUrl = ref('')
const memo = ref('')

const isSubmitting = ref(false)
const errorMessage = ref('')

const handleSubmit = () => {
  if (!name.value.trim()) {
    errorMessage.value = 'プロジェクト名は必須です。'
    return
  }
  if (!description.value.trim()) {
    errorMessage.value = '説明は必須です。'
    return
  }

  try {
    isSubmitting.value = true
    const newProject = createProject(
      name.value.trim(),
      description.value.trim(),
      githubUrl.value.trim(),
      memo.value.trim()
    )
    
    // 詳細ページへ遷移
    router.push(`/projects/${newProject.id}`)
  } catch (error) {
    console.error(error)
    errorMessage.value = 'プロジェクトの作成に失敗しました。'
    isSubmitting.value = false
  }
}
</script>

<template>
  <div class="container form-page">
    <div class="form-header">
      <h1 class="page-title">➕ 新規プロジェクト作成</h1>
      <p class="page-subtitle">新しく公開前チェックリストを管理するプロジェクトを登録します。</p>
    </div>

    <form @submit.prevent="handleSubmit" class="project-form">
      <div v-if="errorMessage" class="error-banner">
        ⚠️ {{ errorMessage }}
      </div>

      <div class="form-group">
        <label for="proj-name">プロジェクト名 <span class="required">*</span></label>
        <input 
          id="proj-name" 
          type="text" 
          v-model="name" 
          placeholder="例: ポートフォリオ用Webサイト" 
          required
          class="form-control"
        />
      </div>

      <div class="form-group">
        <label for="proj-desc">プロジェクトの説明 <span class="required">*</span></label>
        <textarea 
          id="proj-desc" 
          v-model="description" 
          placeholder="例: ポートフォリオとして公開予定の、Nuxt 3で作成したWebアプリケーション。" 
          required
          rows="3"
          class="form-control"
        ></textarea>
      </div>

      <div class="form-group">
        <label for="proj-github">GitHubリポジトリURL <span class="optional">(任意)</span></label>
        <input 
          id="proj-github" 
          type="url" 
          v-model="githubUrl" 
          placeholder="https://github.com/developer/portfolio-repo" 
          class="form-control"
        />
      </div>

      <div class="form-group">
        <label for="proj-memo">個別メモ <span class="optional">(任意)</span></label>
        <textarea 
          id="proj-memo" 
          v-model="memo" 
          placeholder="例: ローカルのSQLiteファイルや、.envファイルが誤ってGitにコミットされていないか念入りに確認する。" 
          rows="4"
          class="form-control"
        ></textarea>
      </div>

      <div class="form-actions">
        <button type="button" @click="router.back()" class="btn btn-secondary">
          キャンセル
        </button>
        <button type="submit" :disabled="isSubmitting" class="btn btn-primary">
          {{ isSubmitting ? '作成中...' : 'プロジェクト作成' }}
        </button>
      </div>
    </form>
  </div>
</template>

<style scoped>
.form-page {
  max-width: 650px !important;
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.form-header {
  border-bottom: 1px solid var(--border-color);
  padding-bottom: 1rem;
}

.page-title {
  font-size: 1.5rem;
  margin-bottom: 0.25rem;
}

.page-subtitle {
  color: var(--text-secondary);
  font-size: 0.9rem;
}

.project-form {
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.required {
  color: var(--danger);
  margin-left: 2px;
}

.optional {
  font-size: 0.8rem;
  color: var(--text-muted);
  font-weight: normal;
  margin-left: 4px;
}

.error-banner {
  background-color: var(--danger-light);
  border: 1px solid var(--danger);
  color: var(--danger);
  padding: 0.75rem 1rem;
  border-radius: var(--radius-md);
  font-size: 0.9rem;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 1rem;
  border-top: 1px solid var(--border-color);
  padding-top: 1.5rem;
}
</style>
