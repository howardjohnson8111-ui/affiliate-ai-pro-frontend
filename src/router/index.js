import { createRouter, createWebHistory } from 'vue-router';

import HomeView from '../views/HomeView.vue';
import CampaignsView from '../views/CampaignsView.vue';
import StocksView from '../views/StocksView.vue';
import FinancesView from '../views/FinancesView.vue';
import LearningView from '../views/LearningView.vue';
import SettingsView from '../views/SettingsView.vue';
import TrendsView from '../views/TrendsView.vue';

const routes = [
  { path: '/', name: 'Home', component: HomeView },
  { path: '/campaigns', name: 'Campaigns', component: CampaignsView },
  { path: '/stocks', name: 'Stocks', component: StocksView },
  { path: '/finances', name: 'Finances', component: FinancesView },
  { path: '/learning', name: 'Learning', component: LearningView },
  { path: '/settings', name: 'Settings', component: SettingsView },
  { path: '/trends', name: 'Trends', component: TrendsView }
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
});

export default router;
