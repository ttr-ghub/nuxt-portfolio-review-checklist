<script setup lang="ts">
interface Props {
  value: number
  height?: string
  showText?: boolean
}

withDefaults(defineProps<Props>(), {
  height: '8px',
  showText: false
})
</script>

<template>
  <div class="progress-bar-container">
    <div class="progress-bar-track" :style="{ height }">
      <div 
        class="progress-bar-fill" 
        :style="{ width: `${value}%` }"
        :class="{ 'is-complete': value === 100 }"
      ></div>
    </div>
    <span v-if="showText" class="progress-text">{{ value }}%</span>
  </div>
</template>

<style scoped>
.progress-bar-container {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  width: 100%;
}
.progress-bar-track {
  background-color: var(--bg-tertiary);
  border-radius: 999px;
  flex: 1;
  overflow: hidden;
}
.progress-bar-fill {
  background-color: var(--accent);
  border-radius: 999px;
  height: 100%;
  transition: width 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}
.progress-bar-fill.is-complete {
  background-color: var(--success);
}
.progress-text {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-secondary);
  min-width: 2.5rem;
  text-align: right;
}
</style>
