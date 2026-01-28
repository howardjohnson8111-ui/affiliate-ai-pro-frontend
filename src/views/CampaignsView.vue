<template>
  <div class="page content-wrapper">
    <header class="page-header">
      <h1>Campaign Manager</h1>
      <p>Create, track, and optimize your marketing campaigns across all platforms.</p>
    </header>

    <div class="campaign-form">
      <h3>Create New Campaign</h3>
      <div class="form-group">
        <label>Campaign Name:</label>
        <input v-model="newCampaign.name" placeholder="e.g., Summer Sale 2026" />
      </div>
      <div class="form-group">
        <label>Platform:</label>
        <select v-model="newCampaign.platform">
          <option value="">Select Platform</option>
          <option value="Instagram">Instagram</option>
          <option value="Facebook">Facebook</option>
          <option value="TikTok">TikTok</option>
          <option value="Twitter">Twitter</option>
        </select>
      </div>
      <div class="form-group">
        <label>Status:</label>
        <select v-model="newCampaign.status">
          <option value="draft">Draft</option>
          <option value="active">Active</option>
          <option value="paused">Paused</option>
        </select>
      </div>
      <button @click="createCampaign">Create Campaign</button>
    </div>

    <div class="campaigns-list">
      <h3>Active Campaigns</h3>
      <div v-if="campaigns.length === 0" class="empty-state">
        No campaigns yet. Create your first one!
      </div>
      <div v-for="campaign in campaigns" :key="campaign.id" class="campaign-card">
        <h4>{{ campaign.name }}</h4>
        <p><strong>Platform:</strong> {{ campaign.platform }}</p>
        <p><strong>Status:</strong> <span :class="['status', campaign.status]">{{ campaign.status }}</span></p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'CampaignsView',
  data() {
    return {
      newCampaign: { name: '', platform: '', status: 'draft' },
      campaigns: [
        { id: 1, name: 'Q1 Promo', platform: 'Instagram', status: 'active' },
        { id: 2, name: 'Summer Sale', platform: 'Facebook', status: 'draft' }
      ]
    };
  },
  methods: {
    createCampaign() {
      if (this.newCampaign.name && this.newCampaign.platform) {
        this.campaigns.push({
          id: Date.now(),
          ...this.newCampaign
        });
        this.newCampaign = { name: '', platform: '', status: 'draft' };
      }
    }
  }
};
</script>

<style scoped>
.campaign-form { background: rgba(255,255,255,0.02); padding: 20px; border-radius: 12px; margin: 20px 0; border: 1px solid var(--border-color); }
.form-group { margin-bottom: 15px; }
.form-group label { display: block; margin-bottom: 5px; color: var(--text-color-primary); }
.form-group input, .form-group select { width: 100%; padding: 10px; border-radius: 8px; border: 1px solid var(--border-color); background: transparent; color: var(--text-color-primary); }
.form-group button { padding: 10px 16px; background: var(--accent-color); border: none; border-radius: 8px; color: #021017; font-weight: bold; cursor: pointer; }
.campaigns-list h3 { margin-top: 30px; color: var(--accent-color); }
.campaign-card { background: rgba(255,255,255,0.02); padding: 15px; border-radius: 10px; margin: 10px 0; border: 1px solid var(--border-color); }
.status { padding: 4px 8px; border-radius: 4px; font-size: 0.85rem; }
.status.active { background: #34d399; color: #021017; }
.status.draft { background: #94a3b8; color: #021017; }
.status.paused { background: #f59e0b; color: #021017; }
.empty-state { text-align: center; padding: 20px; color: var(--text-color-secondary); }
</style>
