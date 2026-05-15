<script setup>
import { RouterView, RouterLink, useRoute } from 'vue-router'
const route = useRoute()
</script>

<template>
  <div class="old-dashboard-layout">
    <nav class="sidebar">
      <div class="logo">
        <span class="icon">✂️</span>
        <span class="text">BarberHub</span>
      </div>
      <ul class="nav-links">
        <li :class="{ active: route.name === 'dashboard' }">
          <RouterLink to="/store/dashboard">Dashboard</RouterLink>
        </li>
        <li :class="{ active: route.name === 'appointments' }">
          <RouterLink to="/store/appointments">Appointments</RouterLink>
        </li>
        <li :class="{ active: route.name === 'settings' }">
          <a href="#">Settings</a>
        </li>
      </ul>
    </nav>

    <main class="main-content">
      <header class="top-header">
        <h2>{{ route.name === 'appointments' ? 'Appointments' : 'Dashboard' }}</h2>
        <div class="user-profile">
          <span>Admin</span>
          <div class="avatar"></div>
        </div>
      </header>
      <div class="content-area">
        <router-view name="dashboard" />
      </div>
    </main>
  </div>
</template>

<style>
:root {
  --primary-color: #2563eb;
  --bg-color: #f8fafc;
  --sidebar-bg: #1e293b;
  --text-color: #1e293b;
  --card-bg: #ffffff;
}

body {
  margin: 0;
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  background-color: var(--bg-color);
  color: var(--text-color);
}

.old-dashboard-layout {
  display: flex;
  min-height: 100vh;
}

.sidebar {
  width: 260px;
  background-color: var(--sidebar-bg);
  color: white;
  padding: 2rem 1rem;
  display: flex;
  flex-direction: column;
}

.logo {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 3rem;
  padding: 0 1rem;
}

.nav-links {
  list-style: none;
  padding: 0;
  margin: 0;
}

.nav-links li {
  margin-bottom: 0.5rem;
}

.nav-links a {
  color: #94a3b8;
  text-decoration: none;
  display: block;
  padding: 0.75rem 1rem;
  border-radius: 8px;
  transition: all 0.2s;
}

.nav-links li.active a,
.nav-links a:hover {
  background-color: rgba(255, 255, 255, 0.1);
  color: white;
}

.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.top-header {
  height: 70px;
  background: white;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 2rem;
  border-bottom: 1px solid #e2e8f0;
}

.top-header h2 {
  font-size: 1.25rem;
  margin: 0;
}

.user-profile {
  display: flex;
  align-items: center;
  gap: 12px;
}

.avatar {
  width: 36px;
  height: 36px;
  background: #e2e8f0;
  border-radius: 50%;
}

.content-area {
  padding: 2rem;
  overflow-y: auto;
  flex: 1;
}
</style>
