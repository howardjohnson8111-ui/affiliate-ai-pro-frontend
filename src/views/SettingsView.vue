<template>
  <div class="page content-wrapper">
    <header class="page-header">
      <h1>App Customizer</h1>
      <p>Tweak themes, personas, and integrations for your AI suite.</p>
    </header>

    <div class="settings-grid">
      <div class="setting">Theme: <strong>Dark</strong></div>
      <div class="setting">Persona: <strong>General</strong></div>
    </div>
  </div>
</template>

<script>
export default { name: 'SettingsView' };
</script>

<style scoped>
.settings-grid { display:flex; gap:16px; margin-top:24px; }
.setting { padding:14px; border-radius:8px; background: rgba(255,255,255,0.02); border:1px solid var(--border-color); color:var(--text-color-secondary); }
.page-header h1 { color: var(--accent-color); }
</style>
