<script setup lang="ts">
useHead({
  titleTemplate: (titleChunk) => {
    return titleChunk ? `${titleChunk} - Portfolio Review Checklist` : 'Portfolio Review Checklist - GitHub公開前の安全チェック';
  },
  meta: [
    { name: 'description', content: 'GitHub公開前にAPIキーや個人情報、不要なファイルが含まれていないかをセルフチェックするチェックリスト管理ツールです。' }
  ],
  htmlAttrs: {
    lang: 'ja'
  }
})
</script>

<template>
  <div class="app-layout">
    <AppHeader />
    <main class="app-main">
      <NuxtPage />
    </main>
  </div>
</template>

<style scoped>
.app-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}
.app-main {
  flex: 1;
  padding: 2.5rem 0;
}
</style>
