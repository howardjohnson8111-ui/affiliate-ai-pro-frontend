<template>
  <div class="dynamic-background" :class="personaClass" aria-hidden="true">
    <div class="bg-layer" />
  </div>
</template>

<script>
export default {
  name: 'DynamicBackground',
  props: { persona: { type: String, default: 'general' } },
  computed: {
    personaClass() { return `bg-${this.persona}`; }
  }
};
</script>

<style scoped>
.dynamic-background {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
}
.dynamic-background .bg-layer {
  width: 100%;
  height: 100%;
  transition: background 0.6s ease, filter 0.6s ease;
}

/* Persona-specific backgrounds (simple gradients as placeholder) */
.bg-general .bg-layer { background: linear-gradient(135deg, #0f172a 0%, #1f2937 100%); }
.bg-campaign-manager .bg-layer { background: linear-gradient(135deg,#061024 0%, #0b3b2e 100%); }
.bg-stock-market-analyst .bg-layer { background: linear-gradient(135deg,#021124 0%, #0b2549 100%); }
.bg-learning-manager .bg-layer { background: linear-gradient(135deg,#111827 0%, #3b2661 100%); }
.bg-financial-assistant .bg-layer { background: linear-gradient(135deg,#08121a 0%, #1b3752 100%); }
.bg-app-customizer .bg-layer { background: linear-gradient(135deg,#04141b 0%, #243b2a 100%); }
.bg-language-assistant .bg-layer { background: linear-gradient(135deg,#08101b 0%, #2e1b3f 100%); }
</style>
