<template>
  <nav class="sidebar">
    <div class="sidebar-header">
      <div class="logo-icon">✨</div>
      <h1 class="logo-text">AI PRO</h1>
    </div>

    <ul class="nav-links">
      <li v-for="item in navItems" :key="item.name" :class="{ active: currentPath === item.path }">
        <router-link :to="item.path" @click="navigate(item)">
          <span class="icon">{{ item.icon }}</span>
          <span class="label">{{ item.label }}</span>
        </router-link>
      </li>
    </ul>

    <div class="user-info">
      <div class="user-avatar">👤</div>
      <div class="user-details">
        <p class="user-name">Demon</p>
        <p class="user-role">Owner</p>
      </div>
    </div>
  </nav>
</template>

<script>
export default {
  name: 'SidebarNav',
  data() {
    return {
      navItems: [
        { name: 'chat', label: 'AI Executive Chat', icon: '💬', path: '/', persona: 'general' },
        { name: 'campaigns', label: 'Campaign Manager', icon: '🎯', path: '/campaigns', persona: 'campaign-manager' },
        { name: 'stocks', label: 'Stock Analyst', icon: '📈', path: '/stocks', persona: 'stock-market-analyst' },
        { name: 'trends', label: 'E-Commerce Trends', icon: '🛍️', path: '/trends', persona: 'dropshipping-analyst' },
        { name: 'finances', label: 'Financial Assistant', icon: '💰', path: '/finances', persona: 'financial-assistant' },
        { name: 'learning', label: 'Learning Manager', icon: '🎓', path: '/learning', persona: 'learning-manager' },
        { name: 'settings', label: 'App Customizer', icon: '⚙️', path: '/settings', persona: 'app-customizer' },
      ]
    };
  },
  computed: { currentPath() { return this.$route ? this.$route.path : '/'; } },
  methods: {
    navigate(item) {
      // emit persona up to parent
      this.$emit('change-persona', item.persona);
      // use router to navigate
      if (this.$router) this.$router.push(item.path).catch(()=>{});
    }
  }
};
</script>

<style scoped>
.sidebar {
  width: 260px;
  height: 100vh;
  background: rgba(0, 0, 0, 0.28);
  backdrop-filter: blur(10px);
  border-right: 1px solid var(--border-color);
  display: flex;
  flex-direction: column;
  padding: 20px;
  transition: border-color var(--transition-speed);
  z-index: 20;
}

.sidebar-header { display: flex; align-items: center; gap: 15px; margin-bottom: 40px; }
.logo-icon { font-size: 2rem; filter: drop-shadow(0 0 5px var(--accent-color)); }
.logo-text { font-size: 1.2rem; letter-spacing: 2px; font-weight: bold; color: var(--text-color-primary); }

.nav-links { list-style: none; padding: 0; margin: 0; flex-grow: 1; }
.nav-links li { margin-bottom: 10px; }
.nav-links a { display:flex; align-items:center; gap:15px; padding:12px 15px; text-decoration:none; color:var(--text-color-secondary); border-radius:8px; }
.nav-links li.active a, .nav-links a:hover { background: rgba(255,255,255,0.03); color:var(--text-color-primary); box-shadow: inset 4px 0 0 var(--accent-color); }
.icon { font-size: 1.2rem; }

.user-info { border-top: 1px solid rgba(255,255,255,0.06); padding-top: 20px; display:flex; align-items:center; gap:12px; }
.user-avatar { font-size:1.5rem; background: var(--bg-color-secondary); width:40px; height:40px; display:flex; align-items:center; justify-content:center; border-radius:50%; border:1px solid var(--accent-color); }
.user-name { font-weight:bold; margin:0; font-size:0.9rem; }
</style>
