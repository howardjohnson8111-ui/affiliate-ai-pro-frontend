<template>
  <div id="app" :class="currentPersonaClass">
    <DynamicBackground :persona="activePersona" />
    <SidebarNav @change-persona="setPersona" />

    <div class="app-content">
      <router-view />
    </div>
  </div>
</template>

<script>
import DynamicBackground from './components/DynamicBackground.vue';
import SidebarNav from './components/Sidebar.vue';

export default {
  name: 'App',
  components: { DynamicBackground, SidebarNav },
  data() {
    return { activePersona: 'general' };
  },
  computed: {
    currentPersonaClass() {
      return `persona-${this.activePersona}`;
    }
  },
  methods: {
    setPersona(personaName) {
      this.activePersona = personaName;
      console.log(`Persona switched to: ${personaName}`);
    }
  }
};
</script>

<style>
@import './assets/styles/global.css';

#app {
  min-height: 100vh;
  display: flex;
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.app-content {
  flex: 1;
  padding: 24px;
  z-index: 10;
}
</style>
