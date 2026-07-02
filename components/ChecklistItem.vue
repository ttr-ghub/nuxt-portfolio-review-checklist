<script setup lang="ts">
import type { ChecklistItem } from '~/types/project'

interface Props {
  item: ChecklistItem
}

defineProps<Props>()
defineEmits<{
  (e: 'toggle'): void
}>()

const getCategoryLabel = (category: string) => {
  switch (category) {
    case 'sensitive-info': return '個人情報・機密'
    case 'credentials': return '認証・認証情報'
    case 'files': return 'ファイル・除外'
    case 'readme': return 'README'
    case 'license': return 'ライセンス'
    case 'git': return 'Git設定'
    default: return category
  }
}
</script>

<template>
  <div class="checklist-item" :class="{ 'is-checked': item.checked }">
    <label class="checkbox-label">
      <input 
        type="checkbox" 
        :checked="item.checked" 
        @change="$emit('toggle')"
        class="checkbox-input"
      />
      <span class="custom-checkbox"></span>
      <span class="item-text">{{ item.label }}</span>
    </label>
    <span :class="`badge badge-${item.category}`">
      {{ getCategoryLabel(item.category) }}
    </span>
  </div>
</template>

<style scoped>
.checklist-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.85rem 1.25rem;
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);
}

.checklist-item:hover {
  border-color: var(--accent);
  background-color: var(--bg-tertiary);
}

.checklist-item.is-checked {
  border-color: var(--success-light);
  background-color: rgba(34, 197, 94, 0.05);
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  cursor: pointer;
  flex: 1;
  font-size: 0.95rem;
  user-select: none;
}

.checkbox-input {
  position: absolute;
  opacity: 0;
  cursor: pointer;
  height: 0;
  width: 0;
}

.custom-checkbox {
  position: relative;
  height: 20px;
  width: 20px;
  background-color: var(--bg-tertiary);
  border: 1.5px solid var(--border-color);
  border-radius: var(--radius-sm);
  transition: all var(--transition-fast);
  flex-shrink: 0;
}

.checkbox-label:hover .checkbox-input ~ .custom-checkbox {
  border-color: var(--accent);
}

.checkbox-input:checked ~ .custom-checkbox {
  background-color: var(--success);
  border-color: var(--success);
}

.custom-checkbox:after {
  content: "";
  position: absolute;
  display: none;
  left: 6px;
  top: 2px;
  width: 5px;
  height: 10px;
  border: solid white;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}

.checkbox-input:checked ~ .custom-checkbox:after {
  display: block;
}

.item-text {
  color: var(--text-primary);
  transition: color var(--transition-fast);
}

.checkbox-input:checked ~ .item-text {
  color: var(--text-secondary);
  text-decoration: line-through;
}

.badge {
  flex-shrink: 0;
  white-space: nowrap;
}
</style>
