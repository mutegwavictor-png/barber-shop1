<script setup>
import { ref, computed } from 'vue'

const barbershop = ref([])

const barbershops = [
  { id: 12, place: 'Thika', phonenumber: '0732123123', rating: 4.8, status: 'Open' },
  { id: 23, place: 'Kisumu', phonenumber: '0732123123', rating: 4.5, status: 'Open' },
  { id: 34, place: 'Mombasa', phonenumber: '0732123123', rating: 4.9, status: 'Busy' },
  { id: 40, place: 'Nairobi', phonenumber: '0732123123', rating: 4.7, status: 'Open' },
  { id: 56, place: 'Nakuru', phonenumber: '0732123123', rating: 4.6, status: 'Closed' },
  { id: 69, place: 'Kampala', phonenumber: '0732123123', rating: 4.4, status: 'Open' },
]

const searchQuery = ref('')

const filteredBarbershops = computed(() => {
  return barbershops.filter((shop) =>
    shop.place.toLowerCase().includes(searchQuery.value.toLowerCase()),
  )
})
</script>

<template>
  <div class="dashboard-container">
    <div class="header-section">
      <div>
        <h1 class="title">Available Barbershops</h1>
        <p class="subtitle">Select your preferred location to book an appointment</p>
      </div>
      <div class="search-wrapper">
        <span class="search-icon">🔍</span>
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search locations..."
          class="search-input"
        />
      </div>
    </div>

    <div class="grid-container">
      <div v-for="shop in filteredBarbershops" :key="shop.id" class="shop-card">
        <div class="card-header">
          <div class="status-badge" :class="shop.status.toLowerCase()">
            {{ shop.status }}
          </div>
          <div class="rating">
            <span class="star">⭐</span>
            {{ shop.rating }}
          </div>
        </div>

        <div class="card-body">
          <h3 class="shop-location">{{ shop.place }}</h3>
          <p class="shop-id">ID: #{{ shop.id }}</p>

          <div class="contact-info">
            <span class="phone-icon">📞</span>
            <span class="phone-number">{{ shop.phonenumber }}</span>
          </div>
        </div>

        <div class="card-footer">
          <button class="book-btn">Book Appointment</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.dashboard-container {
  max-width: 1200px;
  margin: 0 auto;
}

.header-section {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 2rem;
  gap: 2rem;
  flex-wrap: wrap;
}

.title {
  font-size: 2rem;
  font-weight: 800;
  color: #1e293b;
  margin: 0 0 0.5rem 0;
  letter-spacing: -0.025em;
}

.subtitle {
  color: #64748b;
  margin: 0;
  font-size: 1rem;
}

.search-wrapper {
  position: relative;
  width: 100%;
  max-width: 350px;
}

.search-icon {
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  color: #94a3b8;
  pointer-events: none;
}

.search-input {
  width: 100%;
  padding: 0.75rem 1rem 0.75rem 3rem;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  background: white;
  font-size: 0.95rem;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
}

.search-input:focus {
  outline: none;
  border-color: #2563eb;
  box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.1);
}

.grid-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
}

.shop-card {
  background: white;
  border-radius: 16px;
  border: 1px solid #f1f5f9;
  padding: 1.5rem;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
}

.shop-card:hover {
  transform: translateY(-4px);
  box-shadow:
    0 20px 25px -5px rgba(0, 0, 0, 0.05),
    0 10px 10px -5px rgba(0, 0, 0, 0.02);
  border-color: #e2e8f0;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.25rem;
}

.status-badge {
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
}

.status-badge.open {
  background: #f0fdf4;
  color: #16a34a;
}

.status-badge.busy {
  background: #fffbeb;
  color: #d97706;
}

.status-badge.closed {
  background: #fef2f2;
  color: #dc2626;
}

.rating {
  display: flex;
  align-items: center;
  gap: 4px;
  font-weight: 600;
  color: #475569;
  font-size: 0.9rem;
}

.shop-location {
  font-size: 1.25rem;
  font-weight: 700;
  color: #1e293b;
  margin: 0 0 0.25rem 0;
}

.shop-id {
  color: #94a3b8;
  font-size: 0.85rem;
  margin-bottom: 1.25rem;
}

.contact-info {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #64748b;
  font-size: 0.95rem;
}

.card-footer {
  margin-top: 1.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid #f1f5f9;
}

.book-btn {
  width: 100%;
  padding: 0.75rem;
  background: #2563eb;
  color: white;
  border: none;
  border-radius: 10px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.book-btn:hover {
  background: #1d4ed8;
  box-shadow: 0 4px 6px -1px rgba(37, 99, 235, 0.2);
}

@media (max-width: 640px) {
  .header-section {
    flex-direction: column;
    align-items: flex-start;
  }

  .search-wrapper {
    max-width: 100%;
  }
}
</style>
