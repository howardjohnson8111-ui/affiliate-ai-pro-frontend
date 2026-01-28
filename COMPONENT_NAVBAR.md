# Frontend Implementation Roadmap

## Current Status: ✅ Foundation Complete

Your Vue.js frontend has:
- ✅ App.vue with persona state management
- ✅ global.css with 6 color themes and dynamic backgrounds
- ✅ CSS variables for consistent styling
- ✅ Responsive design setup

---

## What You Have Access To

### Development Server
```
npm run serve → http://localhost:8080
```

### Backend API
```
http://localhost:3001
```

**Available Endpoints:**
- `POST /signup` - User registration
- `POST /login` - User authentication
- `GET /health` - Server health check
- `GET /api/campaigns` - List campaigns
- `POST /api/campaigns` - Create campaign
- `PUT /api/campaigns/:id` - Update campaign
- `DELETE /api/campaigns/:id` - Delete campaign
- `GET /api/transactions` - List transactions
- `POST /api/transactions` - Create transaction

---

## Next Component to Build: Navbar.vue

### File: `src/components/Navbar.vue`

```vue
<template>
  <nav class="navbar">
    <div class="navbar-container">
      <div class="navbar-brand">
        <span class="logo-icon">⚙️</span>
        <span class="brand-text">Affiliate AI Pro</span>
      </div>

      <div class="navbar-menu">
        <router-link to="/" class="nav-link" active-class="active">
          Dashboard
        </router-link>
        <router-link to="/campaigns" class="nav-link" active-class="active">
          Campaigns
        </router-link>
        <router-link to="/transactions" class="nav-link" active-class="active">
          Transactions
        </router-link>
        <router-link to="/profile" class="nav-link" active-class="active">
          Profile
        </router-link>
      </div>

      <div class="navbar-actions">
        <button @click="togglePersonaMenu" class="persona-button">
          🎭 Personas
        </button>
        <button @click="logout" class="logout-button">
          Logout
        </button>
      </div>
    </div>

    <!-- Persona Menu (dropdown) -->
    <div v-if="showPersonaMenu" class="persona-menu">
      <button 
        v-for="persona in personas"
        :key="persona.id"
        @click="switchPersona(persona.id)"
        :class="['persona-option', { active: persona.id === activePersona }]"
      >
        <span class="persona-icon">{{ persona.icon }}</span>
        <span class="persona-name">{{ persona.name }}</span>
      </button>
    </div>
  </nav>
</template>

<script>
export default {
  name: 'Navbar',
  data() {
    return {
      showPersonaMenu: false,
      activePersona: 'general',
      personas: [
        { id: 'campaign-manager', name: 'Campaign Manager', icon: '📊' },
        { id: 'sales-executive', name: 'Sales Executive', icon: '💼' },
        { id: 'data-analyst', name: 'Data Analyst', icon: '📈' },
        { id: 'financial-advisor', name: 'Financial Advisor', icon: '💰' },
        { id: 'creative-strategist', name: 'Creative Strategist', icon: '🎨' },
        { id: 'general', name: 'General Assistant', icon: '🤖' }
      ]
    };
  },
  methods: {
    togglePersonaMenu() {
      this.showPersonaMenu = !this.showPersonaMenu;
    },
    switchPersona(personaId) {
      this.activePersona = personaId;
      this.$root.setPersona(personaId);
      this.showPersonaMenu = false;
      localStorage.setItem('activePersona', personaId);
    },
    logout() {
      localStorage.removeItem('authToken');
      this.$router.push('/login');
    }
  },
  mounted() {
    const savedPersona = localStorage.getItem('activePersona');
    if (savedPersona) {
      this.switchPersona(savedPersona);
    }
  }
};
</script>

<style scoped>
.navbar {
  background-color: var(--bg-color-secondary);
  border-bottom: 2px solid var(--border-color);
  position: sticky;
  top: 0;
  z-index: 100;
  transition: all var(--transition-normal);
}

.navbar-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: var(--spacing-md) var(--spacing-lg);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--spacing-xl);
}

.navbar-brand {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  font-size: 1.5rem;
  font-weight: bold;
  color: var(--accent-color);
  cursor: pointer;
  transition: transform var(--transition-fast);
}

.navbar-brand:hover {
  transform: scale(1.05);
}

.logo-icon {
  font-size: 2rem;
}

.brand-text {
  background: linear-gradient(135deg, var(--accent-color), var(--accent-color-hover));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.navbar-menu {
  display: flex;
  gap: var(--spacing-lg);
  flex: 1;
  justify-content: center;
}

.nav-link {
  padding: var(--spacing-sm) var(--spacing-md);
  border-radius: 0.375rem;
  transition: all var(--transition-fast);
  position: relative;
  overflow: hidden;
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: -100%;
  width: 100%;
  height: 2px;
  background: var(--accent-color);
  transition: left var(--transition-normal);
}

.nav-link:hover::after,
.nav-link.active::after {
  left: 0;
}

.nav-link.active {
  color: var(--accent-color);
}

.navbar-actions {
  display: flex;
  gap: var(--spacing-md);
}

.persona-button,
.logout-button {
  padding: var(--spacing-sm) var(--spacing-lg);
  border-radius: 0.375rem;
  border: 1px solid var(--border-color);
  background: var(--bg-color-primary);
  color: var(--text-color-primary);
  cursor: pointer;
  transition: all var(--transition-fast);
  font-size: 0.875rem;
  font-weight: 500;
}

.persona-button:hover {
  background: var(--accent-color);
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
}

.logout-button:hover {
  background: #ef4444;
  border-color: #dc2626;
}

/* Persona Menu Dropdown */
.persona-menu {
  position: absolute;
  top: 100%;
  right: 0;
  background: var(--bg-color-secondary);
  border: 1px solid var(--border-color);
  border-radius: 0.375rem;
  padding: var(--spacing-sm);
  min-width: 200px;
  animation: slideDown 0.2s ease-out;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.persona-option {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  width: 100%;
  padding: var(--spacing-sm) var(--spacing-md);
  border: none;
  background: transparent;
  color: var(--text-color-primary);
  cursor: pointer;
  border-radius: 0.375rem;
  transition: all var(--transition-fast);
  text-align: left;
}

.persona-option:hover {
  background: var(--bg-color-primary);
  color: var(--accent-color);
}

.persona-option.active {
  background: var(--accent-color);
  color: white;
  font-weight: 600;
}

.persona-icon {
  font-size: 1.25rem;
}

.persona-name {
  flex: 1;
}

/* Responsive */
@media (max-width: 768px) {
  .navbar-container {
    flex-wrap: wrap;
    gap: var(--spacing-md);
  }

  .navbar-menu {
    order: 3;
    flex-basis: 100%;
    justify-content: space-around;
  }

  .navbar-actions {
    gap: var(--spacing-sm);
  }

  .persona-button,
  .logout-button {
    padding: var(--spacing-xs) var(--spacing-md);
    font-size: 0.75rem;
  }
}

@media (max-width: 480px) {
  .brand-text {
    display: none;
  }

  .nav-link {
    padding: var(--spacing-xs) var(--spacing-sm);
    font-size: 0.875rem;
  }
}
</style>
```

---

## Installation Instructions

1. **Create the file** at `src/components/Navbar.vue`
2. **Paste the code** above
3. **Update App.vue** to include the Navbar component

### Update App.vue:

```vue
<template>
  <div id="app" :class="currentPersonaClass">
    <Navbar />
    <main class="app-main">
      <router-view />
    </main>
  </div>
</template>

<script>
import Navbar from './components/Navbar.vue';

export default {
  name: 'App',
  components: {
    Navbar
  },
  // ... rest of your script
}
</script>

<style>
/* ... existing styles ... */

.app-main {
  flex: 1;
  overflow-y: auto;
}
</style>
```

---

## Testing the Navbar

1. Save the files
2. Check http://localhost:8080/
3. Click "🎭 Personas" button
4. Select different personas to see theme changes
5. Watch the background gradients shift smoothly

---

## Next Components to Build

1. **Navbar.vue** ← You are here
2. **Views/Home.vue** - Dashboard overview
3. **Views/Login.vue** - User authentication
4. **Components/CampaignCard.vue** - Campaign display
5. **Views/Campaigns.vue** - Campaign list & CRUD
6. **Views/Transactions.vue** - Transaction history
7. **Components/PersonaSwitcher.vue** - Persona selection UI

---

## Pro Tips

- **CSS Variables:** Use `var(--accent-color)` to respect theme changes
- **Smooth Transitions:** Use `transition: all var(--transition-normal)`
- **Responsive:** Mobile menu handling with media queries
- **Active States:** Vue Router's `active-class="active"` highlights current page

---

Ready to build? Start with the Navbar component above! 🚀
