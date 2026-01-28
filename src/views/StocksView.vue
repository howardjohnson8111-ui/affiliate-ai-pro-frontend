<template>
  <div class="page content-wrapper">
    <header class="page-header">
      <h1>Stock Market Analyst</h1>
      <p>Real-time quotes, penny stocks, and day trading insights.</p>
    </header>

    <div class="stock-controls">
      <input 
        v-model="searchSymbol" 
        placeholder="Enter stock symbol (e.g., AAPL)" 
        @keyup.enter="fetchQuote"
      />
      <button @click="fetchQuote">Get Quote</button>
      <button @click="fetchPennyStocks">Load Penny Stocks</button>
    </div>

    <div v-if="loading" class="loading">Loading stock data...</div>

    <div v-if="quote" class="quote-card">
      <h3>{{ quote.symbol || searchSymbol }}</h3>
      <div class="quote-price">{{ quote.price || 'N/A' }}</div>
      <div :class="['quote-change', parseFloat(quote.change) > 0 ? 'positive' : 'negative']">
        {{ quote.change }} ({{ quote.changePercent }})
      </div>
    </div>

    <div v-if="pennyStocks.length > 0" class="penny-stocks">
      <h3>Penny Stocks (Under $5)</h3>
      <table class="stock-table">
        <thead>
          <tr>
            <th>Symbol</th>
            <th>Name</th>
            <th>Price</th>
            <th>Change %</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="stock in pennyStocks" :key="stock.symbol">
            <td class="symbol">{{ stock.symbol }}</td>
            <td>{{ stock.name }}</td>
            <td class="price">${{ stock.price }}</td>
            <td :class="['change', stock.change > 0 ? 'positive' : 'negative']">
              {{ stock.change > 0 ? '+' : '' }}{{ stock.change }}%
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
export default {
  name: 'StocksView',
  data() {
    return {
      searchSymbol: 'AAPL',
      quote: null,
      pennyStocks: [],
      loading: false
    };
  },
  methods: {
    async fetchQuote() {
      if (!this.searchSymbol) return;
      this.loading = true;
      try {
        const res = await fetch(`http://localhost:3001/api/external-stocks/quote/${this.searchSymbol}`);
        const data = await res.json();
        this.quote = {
          symbol: this.searchSymbol,
          price: data['05. price'] || data.price || 'N/A',
          change: data['09. change'] || data.change || '0',
          changePercent: data['10. change percent'] || data.changePercent || '0%'
        };
      } catch (err) {
        console.error('Error fetching quote:', err);
        this.quote = { symbol: this.searchSymbol, price: 'Error loading', change: 'N/A', changePercent: 'N/A' };
      } finally {
        this.loading = false;
      }
    },
    async fetchPennyStocks() {
      this.loading = true;
      try {
        const res = await fetch('http://localhost:3001/api/external-stocks/penny-stocks');
        const data = await res.json();
        this.pennyStocks = data.penny_stocks || [];
      } catch (err) {
        console.error('Error fetching penny stocks:', err);
      } finally {
        this.loading = false;
      }
    }
  },
  mounted() {
    this.fetchPennyStocks();
  }
};
</script>

<style scoped>
.stock-controls { margin: 20px 0; display: flex; gap: 10px; }
.stock-controls input { flex: 1; padding: 10px; border-radius: 8px; border: 1px solid var(--border-color); background: transparent; color: var(--text-color-primary); }
.stock-controls button { padding: 10px 16px; border-radius: 8px; background: var(--accent-color); color: #021017; border: none; font-weight: bold; cursor: pointer; }
.loading { text-align: center; padding: 20px; color: var(--text-color-secondary); }
.quote-card { background: rgba(255,255,255,0.02); padding: 20px; border-radius: 12px; border: 1px solid var(--accent-color); margin: 20px 0; }
.quote-price { font-size: 2rem; font-weight: bold; color: var(--accent-color); }
.quote-change { font-size: 1.2rem; margin-top: 10px; }
.quote-change.positive { color: #34d399; }
.quote-change.negative { color: #ef4444; }
.penny-stocks { margin-top: 30px; }
.stock-table { width: 100%; border-collapse: collapse; }
.stock-table th { padding: 12px; text-align: left; border-bottom: 1px solid var(--border-color); color: var(--text-color-primary); font-weight: bold; }
.stock-table td { padding: 12px; border-bottom: 1px solid var(--border-color); color: var(--text-color-secondary); }
.symbol { color: var(--accent-color); font-weight: bold; }
.price { text-align: right; }
.change { text-align: right; font-weight: bold; }
.change.positive { color: #34d399; }
.change.negative { color: #ef4444; }
</style>

