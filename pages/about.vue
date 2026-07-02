<script setup lang="ts">
useHead({
  title: 'このアプリについて'
})
</script>

<template>
  <div class="container about-page">
    <h1 class="page-title">🛡️ About This Application</h1>
    
    <div class="content-card">
      <section class="about-section">
        <h2>アプリの目的</h2>
        <p>
          本アプリケーションは、個人開発したプロジェクトやポートフォリオを GitHub に一般公開（Public化）する前に、機密情報や個人情報の流出、不要なファイルの混入といった事故を防ぐための<strong>セルフチェックリスト管理ツール</strong>です。
        </p>
      </section>

      <section class="about-section">
        <h2>注意事項</h2>
        <div class="alert alert-warning">
          <strong>⚠️ 免責事項</strong>
          <ul>
            <li>本アプリは個人開発の学習・ポートフォリオ用途として作成されました。</li>
            <li>GitHub公開前の確認を補助するためのツールであり、リポジトリの<strong>完全な安全性を保証するものではありません。</strong></li>
            <li>公開前には、チェックリストの項目に関わらず、必ず利用者自身でもリポジトリの内容を最終確認してください。</li>
            <li>重要なデータを扱うリポジトリを操作する場合は、作業前に必ず手動でバックアップを取得することを強く推奨します。</li>
            <li>本ソフトウェアの使用によって直接的または間接的に発生したいかなる損害についても、作者および開発元は一切の責任を負いません。</li>
          </ul>
        </div>
      </section>

      <section class="about-section">
        <h2>セキュアな設計方針</h2>
        <p>
          本アプリはユーザーの利便性と安全性を最優先し、以下のような設計で動作しています。
        </p>
        <div class="design-features">
          <div class="feature-item">
            <span class="feature-icon">🔒</span>
            <div class="feature-text">
              <h3>ローカル完結型</h3>
              <p>外部サーバーやAPIとの通信は一切行わず、入力されたデータやチェック状況はすべて利用者のブラウザ（localStorage）にのみ保存されます。</p>
            </div>
          </div>
          <div class="feature-item">
            <span class="feature-icon">📑</span>
            <div class="feature-text">
              <h3>安全なエクスポート</h3>
              <p>プロジェクトのチェック状況をMarkdown形式で出力できます。公開リポジトリのREADMEや提出ドキュメントへの添付としてご活用ください。</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.about-page {
  max-width: 800px !important;
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.page-title {
  font-size: 1.75rem;
}

.content-card {
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: 2.5rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.about-section {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.about-section h2 {
  font-size: 1.25rem;
  font-weight: 600;
  border-left: 4px solid var(--accent);
  padding-left: 0.75rem;
  margin-bottom: 0.25rem;
}

.about-section p {
  color: var(--text-secondary);
  font-size: 0.95rem;
  line-height: 1.6;
}

.alert {
  padding: 1.25rem;
  border-radius: var(--radius-md);
  font-size: 0.9rem;
  line-height: 1.6;
}

.alert-warning {
  background-color: var(--warning-light);
  border: 1px solid rgba(234, 179, 8, 0.2);
  color: var(--text-primary);
}

.alert-warning strong {
  color: var(--warning);
  display: block;
  margin-bottom: 0.5rem;
  font-size: 1rem;
}

.alert-warning ul {
  padding-left: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.alert-warning li {
  color: var(--text-secondary);
}

.design-features {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  margin-top: 0.5rem;
}

@media (min-width: 600px) {
  .design-features {
    grid-template-columns: repeat(2, 1fr);
  }
}

.feature-item {
  background-color: var(--bg-tertiary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 1.25rem;
  display: flex;
  gap: 1rem;
}

.feature-icon {
  font-size: 1.75rem;
  flex-shrink: 0;
}

.feature-text {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.feature-text h3 {
  font-size: 1rem;
  font-weight: 600;
}

.feature-text p {
  font-size: 0.85rem;
  color: var(--text-secondary);
}
</style>
