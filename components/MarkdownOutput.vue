<script setup lang="ts">
import { ref, computed } from 'vue'
import type { Project } from '~/types/project'

interface Props {
  project: Project
  progress: number
}

const props = defineProps<Props>()

const copied = ref(false)

const markdownText = computed(() => {
  const github = props.project.githubUrl || '未設定'
  const items = props.project.checklist
    .map(item => `* [${item.checked ? 'x' : ' '}] ${item.label}`)
    .join('\n')

  return `# Portfolio Review Result

## Project

* Name: ${props.project.name}
* GitHub: ${github}
* Progress: ${props.progress}%

## Checklist

${items}

## Notes

このチェックリストは補助ツールです。完全な安全性を保証するものではありません。公開前には必ず利用者自身でも確認してください。`
})

const copyToClipboard = async () => {
  try {
    await navigator.clipboard.writeText(markdownText.value)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch (err) {
    console.error('Failed to copy text: ', err)
  }
}
</script>

<template>
  <div class="markdown-output">
    <div class="output-header">
      <h3 class="output-title">Markdown出力結果</h3>
      <button @click="copyToClipboard" class="btn btn-secondary btn-copy" :class="{ 'is-copied': copied }">
        {{ copied ? 'コピー完了！ ✓' : '📋 クリップボードにコピー' }}
      </button>
    </div>
    
    <div class="textarea-container">
      <textarea 
        readonly 
        :value="markdownText" 
        class="markdown-textarea form-control"
        rows="10"
      ></textarea>
    </div>
  </div>
</template>

<style scoped>
.markdown-output {
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.output-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}

.output-title {
  font-size: 1.1rem;
  font-weight: 600;
}

.btn-copy {
  font-size: 0.825rem;
  padding: 0.5rem 1rem;
  transition: all var(--transition-fast);
}

.btn-copy.is-copied {
  background-color: var(--success-light);
  border-color: var(--success);
  color: var(--success);
}

.textarea-container {
  width: 100%;
}

.markdown-textarea {
  font-family: 'Courier New', Courier, monospace;
  font-size: 0.875rem;
  resize: vertical;
  background-color: var(--bg-tertiary);
  color: var(--text-secondary);
  line-height: 1.5;
  border-color: var(--border-color);
}
</style>
