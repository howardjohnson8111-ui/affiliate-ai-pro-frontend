# Vue.js Frontend Development - Getting Started

Your Vue.js frontend foundation is now set up with theming and persona support! 

## ✅ What's Been Created

### 1. **App.vue** - Main Application Component
Location: `src/App.vue`

**Features:**
- Persona-aware component with dynamic CSS class binding
- Router view for page navigation
- Active persona state management
- Smooth theme transitions

**Structure:**
```vue
<div id="app" :class="currentPersonaClass">
  <router-view />
</div>
```

### 2. **global.css** - Global Styles & Theme Variables
Location: `src/assets/styles/global.css`

**Includes:**
- CSS custom properties (variables) for theming
- 6 Persona themes with unique color schemes
- Dynamic gradient backgrounds for each persona
- Base HTML element styling
- Utility classes for layout and spacing
- Responsive design media queries

**Personas Built-In:**
1. **Campaign Manager** - Purple theme
2. **Sales Executive** - Cyan theme
3. **Data Analyst** - Blue theme
4. **Financial Advisor** - Green theme
5. **Creative Strategist** - Pink theme
6. **General Assistant** (Default) - Blue theme

---

## 🚀 Getting Started - Right Now

### Step 1: Start the Development Server
```powershell
cd C:\Users\demon\Desktop\affiliate-ai-pro-frontend
npm run serve
```

You should see:
```
  App running at:
  - Local:   http://localhost:8080/
  - Network: http://192.168.x.x:8080/
```

### Step 2: Open in Browser
Navigate to **http://localhost:8080/**

You'll see a blank page (Vue is running but we haven't built components yet)

### Step 3: Start Editing Files
As you edit files in `src/`, the browser automatically refreshes! This is **Hot Module Replacement (HMR)** - your superpower for development.

---

## 🎨 The Theming System (Office Morpher)

### How Personas Work

The `setPersona()` method in App.vue switches themes:

```javascript
// In any component, call:
this.$root.setPersona('campaign-manager')
this.$root.setPersona('sales-executive')
this.$root.setPersona('data-analyst')
this.$root.setPersona('financial-advisor')
this.$root.setPersona('creative-strategist')
this.$root.setPersona('general')
```

### CSS Variables for Each Theme

Each persona has its own color palette defined in `global.css`:

```css
.persona-campaign-manager {
  --bg-color-primary: #1a1625;      /* Dark purple background */
  --accent-color: #a855f7;           /* Bright purple accent */
  --text-color-primary: #f8f4ff;     /* Light text */
}

.persona-sales-executive {
  --bg-color-primary: #0f1b2e;      /* Dark blue background */
  --accent-color: #06b6d4;           /* Cyan accent */
  --text-color-primary: #e8f4f8;     /* Light cyan text */
}
```

### Custom Gradient Backgrounds

Each persona includes dynamic gradient overlays:

```css
.persona-campaign-manager::before {
  background: radial-gradient(circle at 20% 50%, rgba(168, 85, 247, 0.1) 0%, transparent 50%),
              radial-gradient(circle at 80% 80%, rgba(139, 92, 246, 0.08) 0%, transparent 50%);
}
```

This creates the **dynamic background effect** - smooth gradients that respond to the persona!

---

## 📁 Project Structure

```
affiliate-ai-pro-frontend/
├── public/
│   ├── favicon.ico
│   └── index.html          (Main HTML file)
├── src/
│   ├── assets/
│   │   ├── logo.png
│   │   └── styles/
│   │       └── global.css   (CREATED - Theming system)
│   ├── components/          (Reusable UI components go here)
│   │   └── HelloWorld.vue
│   ├── views/               (Page components go here)
│   │   ├── Home.vue
│   │   └── About.vue
│   ├── App.vue              (UPDATED - Main app component)
│   └── main.js              (Entry point)
├── package.json
├── babel.config.js
├── vue.config.js
└── README.md
```

---

## 🛠️ Next Steps - Building Components

### Component 1: Navigation Bar (Navbar.vue)
Create `src/components/Navbar.vue`:
```vue
<template>
  <nav class="navbar">
    <div class="navbar-brand">Affiliate AI Pro</div>
    <div class="navbar-menu">
      <router-link to="/">Dashboard</router-link>
      <router-link to="/campaigns">Campaigns</router-link>
      <router-link to="/profile">Profile</router-link>
    </div>
  </nav>
</template>

<script>
export default {
  name: 'Navbar'
}
</script>

<style scoped>
.navbar {
  background-color: var(--bg-color-secondary);
  border-bottom: 1px solid var(--border-color);
  padding: var(--spacing-md);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.navbar-brand {
  font-size: 1.5rem;
  font-weight: bold;
  color: var(--accent-color);
}

.navbar-menu {
  display: flex;
  gap: var(--spacing-lg);
}

.navbar-menu a {
  transition: color var(--transition-fast);
}

.navbar-menu a:hover {
  color: var(--accent-color);
}
</style>
```

### Component 2: Dashboard (Home.vue)
Create `src/views/Home.vue` with campaign overview

### Component 3: Persona Switcher
Create `src/components/PersonaSwitcher.vue` to allow theme switching

---

## 🔌 Backend Integration

Your frontend will connect to the backend at `http://localhost:3001`:

```javascript
// In any component:
async fetchCampaigns() {
  const token = localStorage.getItem('authToken');
  
  const response = await fetch('http://localhost:3001/api/campaigns', {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  });
  
  return response.json();
}
```

---

## 📝 CSS Variables Reference

Use these variables throughout your components:

```css
/* Colors */
var(--bg-color-primary)      /* Dark background */
var(--bg-color-secondary)    /* Lighter background */
var(--text-color-primary)    /* Main text */
var(--text-color-secondary)  /* Secondary text */
var(--accent-color)          /* Primary accent */
var(--accent-color-hover)    /* Accent on hover */
var(--border-color)          /* Border color */

/* Spacing */
var(--spacing-xs)    /* 0.25rem */
var(--spacing-sm)    /* 0.5rem */
var(--spacing-md)    /* 1rem */
var(--spacing-lg)    /* 1.5rem */
var(--spacing-xl)    /* 2rem */
var(--spacing-2xl)   /* 3rem */

/* Transitions */
var(--transition-fast)        /* 0.15s */
var(--transition-normal)      /* 0.3s */
var(--transition-slow)        /* 0.5s */

/* Typography */
var(--font-primary)           /* Main font */
var(--font-mono)              /* Code font */
```

---

## 🎯 Development Tips

### 1. Use CSS Variables Everywhere
```css
/* Good */
color: var(--text-color-primary);
background: var(--bg-color-secondary);
transition: all var(--transition-normal);

/* Avoid */
color: #f1f5f9;
background: #1e293b;
transition: all 0.3s;
```

### 2. Leverage Scoped Styles
```vue
<style scoped>
/* Only applies to this component */
.button {
  background: var(--accent-color);
}
</style>
```

### 3. Hot Reload Works Automatically
Just save the file - no refresh needed!

### 4. Use Vue DevTools Browser Extension
Download the Vue.js DevTools extension for debugging

---

## 🧪 Testing During Development

### Check Console Errors
Press `F12` in browser to open DevTools, check Console tab

### Verify Theme Switching
```javascript
// In browser console:
document.querySelector('#app').className
// Should show: "persona-general" or current persona
```

### Inspect Computed Variables
```javascript
// In browser console:
getComputedStyle(document.documentElement).getPropertyValue('--accent-color')
```

---

## ✨ What's Next

1. ✅ Project created and running
2. ⏭️  Build Navigation component
3. ⏭️  Build Home/Dashboard view
4. ⏭️  Build Authentication pages (Login/Signup)
5. ⏭️  Build Campaign Management interface
6. ⏭️  Integrate with backend API
7. ⏭️  Add Persona Switcher
8. ⏭️  Deploy to production

---

## 📚 Resources

- Vue.js Docs: https://vuejs.org
- Vue Router: https://router.vuejs.org
- Tailwind CSS (CSS variable reference): https://tailwindcss.com

---

## 🚀 Ready to Code?

Your development environment is perfectly set up. Now it's time to build those amazing UI components!

**Start with:** Creating the Navigation bar (`src/components/Navbar.vue`) and the Home page (`src/views/Home.vue`).

The foundation is solid - let's build something incredible! 🎨
