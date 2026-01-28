<template>
  <div class="page content-wrapper">
    <header class="page-header">
      <h1>Financial Assistant</h1>
      <p>Manage budgets, forecasts, and invoices with your financial AI assistant.</p>
    </header>

    <div class="finance-overview">
      <div class="card">Budget Remaining: <strong>$24,500</strong></div>
      <div class="card">Monthly Burn: <strong>$4,200</strong></div>
      <div class="card">Upcoming Bills: <strong>$3,100</strong></div>
    </div>
  </div>
</template>

<script>
export default { name: 'FinancesView' };
</script>

<style scoped>
.finance-overview { display:flex; gap:16px; margin-top:24px; }
.card { padding:18px; border-radius:10px; background: rgba(255,255,255,0.02); border:1px solid var(--border-color); color:var(--text-color-secondary); }
.page-header h1 { color: var(--accent-color); }
</style>
