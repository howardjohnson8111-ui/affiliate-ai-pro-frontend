cd "/c/Users/demon/Desktop/affiliate-ai-pro-frontend"
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/howardjohnson8111-ui/affiliate-ai-pro-frontend.git
git branch -M main
git push -u origin main<template>
  <div class="page content-wrapper">
    <div class="page content-wrapper">
      <header class="page-header">
        <h1>E-Commerce Trends & Dropshipping</h1>
        <p>Real-time trending products, price tracking, and market opportunities across Amazon, eBay, and more.</p>
      </header>
    <header class="page-header">
      <h1>E-Commerce Trends & Dropshipping</h1>
      <p>Real-time trending products, price tracking, and market opportunities across Amazon, eBay, and more.</p>
    </header>

    <div class="trends-controls">
      <div class="filter-group">
        <label>Platform:</label>
        <select v-model="selectedPlatform">
          <option value="amazon">Amazon</option>
          <option value="ebay">eBay</option>
          <option value="aliexpress">AliExpress</option>
          <option value="shopee">Shopee</option>
        </select>
      </div>
      <div class="filter-group">
        <label>Category:</label>
        <select v-model="selectedCategory">
          <option value="electronics">Electronics</option>
          <option value="fashion">Fashion</option>
          <option value="home">Home & Garden</option>
          <option value="health">Health & Beauty</option>
          <option value="sports">Sports & Outdoors</option>
        </select>
      </div>
      <button @click="fetchTrends">Load Trends</button>
    </div>

    <div v-if="loading" class="loading">Loading trending products...</div>

    <div class="trends-grid">
      <div v-for="trend in trends" :key="trend.id" class="trend-card">
        <div class="trend-image">📦</div>
        <h4>{{ trend.name }}</h4>
        <p class="price">Current Price: <strong>${{ trend.price }}</strong></p>
        <p class="trend-info">
          <span class="trending-badge">{{ trend.trendStatus }}</span>
          <span class="volume">📈 {{ trend.monthlySearches }}K searches/mo</span>
        </p>
        <p class="supplier">{{ trend.suppliers }} suppliers available</p>
        <div class="trend-score">
          <div class="score-bar" :style="{ width: trend.profitMargin + '%' }"></div>
          <span>Profit Margin: {{ trend.profitMargin }}%</span>
        </div>
        <button @click="addToWatchlist(trend)">Add to Watchlist</button>
      </div>
    </div>

    <div v-if="watchlist.length > 0" class="watchlist">
      <h3>📌 My Watchlist</h3>
      <table class="watchlist-table">
        <thead>
          <tr>
            <th>Product</th>
            <th>Platform</th>
            <th>Current Price</th>
            <th>Profit Margin</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in watchlist" :key="item.id">
            <td>{{ item.name }}</td>
            <td>{{ item.platform }}</td>
            <td>${{ item.price }}</td>
            <td>{{ item.profitMargin }}%</td>
      <div>
        <h2>Interactive 3D Model</h2>
        <div ref="threeContainer" style="width: 100%; height: 400px;"></div>
        <button @click="changeColor">Change Cube Color</button>
      </div>
            <td><button @click="removeFromWatchlist(item.id)" class="remove-btn">Remove</button></td>
          </tr>
        </tbody>
      </table>
  import * as THREE from 'three';
  import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
    </div>
  </div>
</template>

<script>
export default {
  name: 'TrendsView',
  data() {
    return {
        scene: null,
        camera: null,
        renderer: null,
        cube: null,
        controls: null,
      selectedPlatform: 'amazon',
      selectedCategory: 'electronics',
      loading: false,
      trends: [],
      watchlist: []
    };
  },
  methods: {
    async fetchTrends() {
      this.loading = true;
      // Simulated trending products data
      setTimeout(() => {
        this.trends = [
          { id: 1, name: 'Wireless Earbuds', price: 24.99, trendStatus: '🔥 Trending', monthlySearches: 125, suppliers: 340, profitMargin: 65, platform: this.selectedPlatform },
          { id: 2, name: 'Phone Holder Mount', price: 8.99, trendStatus: '📈 Rising', monthlySearches: 89, suppliers: 520, profitMargin: 72, platform: this.selectedPlatform },
          { id: 3, name: 'USB-C Cable', price: 5.49, trendStatus: '💹 Stable', monthlySearches: 215, suppliers: 890, profitMargin: 58, platform: this.selectedPlatform },
          { id: 4, name: 'Phone Case Bulk', price: 2.15, trendStatus: '🔥 Trending', monthlySearches: 156, suppliers: 720, profitMargin: 80, platform: this.selectedPlatform },
          { id: 5, name: 'LED Desk Lamp', price: 12.99, trendStatus: '📈 Rising', monthlySearches: 98, suppliers: 285, profitMargin: 70, platform: this.selectedPlatform }
        ];
        this.loading = false;
      }, 800);
    },
    addToWatchlist(trend) {
      if (!this.watchlist.find(w => w.id === trend.id)) {
        this.watchlist.push({ ...trend });
      },
      initThree() {
        const width = this.$refs.threeContainer.clientWidth;
        const height = this.$refs.threeContainer.clientHeight;
        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
        this.renderer = new THREE.WebGLRenderer({ antialias: true });
        this.renderer.setSize(width, height);
        this.$refs.threeContainer.appendChild(this.renderer.domElement);

        // Add a cube
        const geometry = new THREE.BoxGeometry();
        const material = new THREE.MeshStandardMaterial({ color: 0x00ff00 });
        this.cube = new THREE.Mesh(geometry, material);
        this.scene.add(this.cube);

        // Add light
        const light = new THREE.DirectionalLight(0xffffff, 1);
        light.position.set(5, 5, 5);
        this.scene.add(light);

        // Camera position
        this.camera.position.z = 3;

        // Controls
        this.controls = new OrbitControls(this.camera, this.renderer.domElement);

        this.animate();
      },
      animate() {
        requestAnimationFrame(this.animate);
        if (this.cube) {
          this.cube.rotation.x += 0.01;
          this.cube.rotation.y += 0.01;
        }
        if (this.controls) this.controls.update();
        if (this.renderer && this.scene && this.camera) {
          this.renderer.render(this.scene, this.camera);
        }
      },
      changeColor() {
        if (this.cube) {
          this.cube.material.color.set(Math.random() * 0xffffff);
        }
      },
      onWindowResize() {
        if (!this.camera || !this.renderer) return;
        const width = this.$refs.threeContainer.clientWidth;
        const height = this.$refs.threeContainer.clientHeight;
        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(width, height);
        console.log(`Added ${trend.name} to watchlist`);
      }
    },
    removeFromWatchlist(id) {
      this.initThree();
      window.addEventListener('resize', this.onWindowResize);
    },
    beforeDestroy() {
      window.removeEventListener('resize', this.onWindowResize);
      if (this.renderer) {
        this.renderer.dispose();
      }
      this.watchlist = this.watchlist.filter(item => item.id !== id);
    }
  },
  mounted() {
    this.fetchTrends();
  div[ref="threeContainer"] {
    background: #222;
    border-radius: 8px;
    margin-bottom: 1em;
  }
  }
};
</script>

<style scoped>
.trends-controls { display: flex; gap: 15px; margin: 20px 0; flex-wrap: wrap; }
.filter-group { display: flex; flex-direction: column; gap: 5px; }
.filter-group label { color: var(--text-color-primary); font-weight: bold; }
.filter-group select { padding: 8px 12px; border-radius: 8px; border: 1px solid var(--border-color); background: transparent; color: var(--text-color-primary); }
.trends-controls button { padding: 10px 20px; background: var(--accent-color); border: none; border-radius: 8px; color: #021017; font-weight: bold; cursor: pointer; align-self: flex-end; }
.loading { text-align: center; padding: 30px; color: var(--text-color-secondary); }

.trends-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 16px; margin: 20px 0; }
.trend-card { background: rgba(255,255,255,0.02); border: 1px solid var(--border-color); border-radius: 12px; padding: 16px; transition: all 0.3s; }
.trend-card:hover { border-color: var(--accent-color); box-shadow: 0 0 20px rgba(79,209,197,0.15); }
.trend-image { font-size: 3rem; text-align: center; margin-bottom: 10px; }
.trend-card h4 { color: var(--accent-color); margin: 10px 0; }
.price { color: #34d399; font-size: 1.1rem; margin: 8px 0; }
.trend-info { font-size: 0.9rem; color: var(--text-color-secondary); margin: 8px 0; }
.trending-badge { background: #ef4444; padding: 2px 6px; border-radius: 4px; color: white; margin-right: 8px; }
.volume { display: block; margin-top: 4px; }
.supplier { color: var(--text-color-secondary); margin: 8px 0; }
.trend-score { margin: 12px 0; }
.score-bar { display: block; height: 6px; background: var(--accent-color); border-radius: 3px; margin-bottom: 4px; }
.trend-card button { width: 100%; padding: 10px; margin-top: 10px; background: var(--accent-color); border: none; border-radius: 8px; color: #021017; font-weight: bold; cursor: pointer; }

.watchlist { margin-top: 40px; }
.watchlist-table { width: 100%; border-collapse: collapse; }
.watchlist-table th { padding: 12px; text-align: left; border-bottom: 2px solid var(--accent-color); color: var(--text-color-primary); font-weight: bold; }
.watchlist-table td { padding: 12px; border-bottom: 1px solid var(--border-color); color: var(--text-color-secondary); }
.remove-btn { padding: 6px 12px; background: #ef4444; border: none; border-radius: 6px; color: white; cursor: pointer; }
</style>
