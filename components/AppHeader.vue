<template>
  <header class="app-header">
    <div class="container header-container">
      <NuxtLink to="/" class="logo-link">
        <span class="logo-icon">🛡️</span>
        <span class="logo-text">Portfolio Review Checklist</span>
      </NuxtLink>
      <nav class="nav-links">
        <NuxtLink to="/" class="nav-link">ダッシュボード</NuxtLink>
        <NuxtLink to="/projects" class="nav-link">プロジェクト一覧</NuxtLink>
        <NuxtLink to="/about" class="nav-link">About</NuxtLink>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.app-header {
  background-color: var(--bg-secondary);
  border-bottom: 1px solid var(--border-color);
  padding: 1rem 0;
  position: sticky;
  top: 0;
  z-index: 100;
}
.header-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.logo-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 700;
  font-size: 1.15rem;
  color: var(--text-primary);
  text-decoration: none;
}
.logo-link:hover {
  color: var(--accent);
}
.logo-icon {
  font-size: 1.25rem;
}
.nav-links {
  display: flex;
  gap: 1.5rem;
}
.nav-link {
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--text-secondary);
  text-decoration: none;
  transition: color var(--transition-fast);
}
.nav-link:hover {
  color: var(--text-primary);
}
.nav-link.router-link-active {
  color: var(--accent);
}
</style>
