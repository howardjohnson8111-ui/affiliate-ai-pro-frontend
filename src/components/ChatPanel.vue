<template>
  <div class="chat-panel">
    <div class="messages">
      <div v-for="(m, idx) in messages" :key="idx" :class="['message', m.role]">
        <div class="content">{{ m.text }}</div>
      </div>
    </div>

    <form @submit.prevent="sendMessage" class="composer">
      <input v-model="current" placeholder="Ask the AI..." />
      <button type="submit">Send</button>
    </form>
  </div>
</template>

<script>
export default {
  name: 'ChatPanel',
  data() {
    return {
      messages: [],
      current: ''
    };
  },
  methods: {
    async sendMessage() {
      const text = this.current && this.current.trim();
      if (!text) return;
      this.messages.push({ role: 'user', text });
      this.current = '';

      try {
        const res = await fetch('http://localhost:5001/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: text })
        });
        const json = await res.json();
        if (json.response) {
          this.messages.push({ role: 'assistant', text: json.response });
        } else if (json.error) {
          this.messages.push({ role: 'assistant', text: 'Error: ' + json.error });
        }
      } catch (err) {
        this.messages.push({ role: 'assistant', text: 'Network error: ' + err.message });
      }
    }
  }
};
</script>

<style scoped>
.chat-panel { max-width: 820px; margin: 20px auto; display:flex; flex-direction:column; gap:12px; }
.messages { background: rgba(255,255,255,0.02); padding:12px; border-radius:10px; min-height:220px; max-height:60vh; overflow:auto; border:1px solid var(--border-color); }
.message { padding:8px 10px; margin-bottom:8px; border-radius:8px; }
.message.user { background: rgba(79,209,197,0.08); align-self:flex-end; }
.message.assistant { background: rgba(255,255,255,0.02); align-self:flex-start; }
.composer { display:flex; gap:8px; }
.composer input { flex:1; padding:10px; border-radius:8px; border:1px solid var(--border-color); background:transparent; color:var(--text-color-primary); }
.composer button { padding:10px 16px; border-radius:8px; background:var(--accent-color); border:none; color:#021017; font-weight:bold; }
</style>
