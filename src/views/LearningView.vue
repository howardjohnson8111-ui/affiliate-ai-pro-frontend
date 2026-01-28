<template>
  <div class="page content-wrapper">
    <header class="page-header">
      <h1>Learning & Dev Manager</h1>
      <p>Plan training, track progress, and manage learning objectives.</p>
    </header>

    <div class="modules">
      <div class="module">Onboarding Course: 72% complete</div>
      <div class="module">Leadership Path: 40% complete</div>
    </div>
  </div>
</template>

<script>
export default { name: 'LearningView' };
</script>

<style scoped>
.modules { display:flex; gap:12px; margin-top:20px; }
.module { padding:16px; border-radius:10px; background: rgba(255,255,255,0.02); border:1px solid var(--border-color); color:var(--text-color-secondary); }
.page-header h1 { color: var(--accent-color); }
</style>
