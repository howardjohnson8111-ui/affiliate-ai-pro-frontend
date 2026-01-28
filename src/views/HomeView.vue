<template>
  <div class="page content-wrapper">
    <header class="page-header">
      <h1>AI Executive Chat</h1>
      <p>Your central command hub. Talk to any of your AI Executive Assistants here.</p>
    </header>

    <ChatPanel />
  </div>
</template>

<script>
import ChatPanel from '@/components/ChatPanel.vue';

export default { name: 'HomeView', components: { ChatPanel } };
</script>

<style scoped>
.page-header h1 { color: var(--accent-color); text-transform: uppercase; letter-spacing: 2px; }
</style>
