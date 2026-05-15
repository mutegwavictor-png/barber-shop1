<script setup>
import { ref, computed } from 'vue'

const appointments = ref([
  {
    id: 1,
    customer: 'John Doe',
    service: 'Haircut & Beard Trim',
    date: '2026-05-20',
    time: '10:00 AM',
    status: 'Confirmed',
    price: '$45',
  },
  {
    id: 2,
    customer: 'Jane Smith',
    service: 'Hair Styling',
    date: '2026-05-20',
    time: '11:30 AM',
    status: 'Pending',
    price: '$60',
  },
  {
    id: 3,
    customer: 'Mike Johnson',
    service: 'Classic Shave',
    date: '2026-05-21',
    time: '09:00 AM',
    status: 'Completed',
    price: '$30',
  },
  {
    id: 4,
    customer: 'Sarah Wilson',
    service: 'Coloring',
    date: '2026-05-21',
    time: '02:00 PM',
    status: 'Cancelled',
    price: '$85',
  },
  {
    id: 5,
    customer: 'Alex Brown',
    service: 'Kids Haircut',
    date: '2026-05-22',
    time: '04:00 PM',
    status: 'Confirmed',
    price: '$25',
  },
])

const searchQuery = ref('')
const statusFilter = ref('All')

const filteredAppointments = computed(() => {
  return appointments.value.filter((app) => {
    const matchesSearch =
      app.customer.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      app.service.toLowerCase().includes(searchQuery.value.toLowerCase())
    const matchesStatus = statusFilter.value === 'All' || app.status === statusFilter.value
    return matchesSearch && matchesStatus
  })
})

const getStatusClass = (status) => {
  return status.toLowerCase()
}
</script>

<template>
  <div class="appointments-container">
    <div class="header-section">
      <div>
        <h1 class="title">Appointments</h1>
        <p class="subtitle">Manage and track all customer bookings</p>
      </div>
      <div class="actions">
        <button class="add-btn">+ New Appointment</button>
      </div>
    </div>

    <div class="filters-bar">
      <div class="search-wrapper">
        <span class="search-icon">🔍</span>
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search by customer or service..."
          class="search-input"
        />
      </div>
      <div class="filter-group">
        <label>Status:</label>
        <select v-model="statusFilter" class="status-select">
          <option>All</option>
          <option>Confirmed</option>
          <option>Pending</option>
          <option>Completed</option>
          <option>Cancelled</option>
        </select>
      </div>
    </div>

    <div class="table-card">
      <table class="appointments-table">
        <thead>
          <tr>
            <th>Customer</th>
            <th>Service</th>
            <th>Date & Time</th>
            <th>Price</th>
            <th>Status</th>
            <th class="text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="app in filteredAppointments" :key="app.id">
            <td>
              <div class="customer-info">
                <div class="customer-avatar">{{ app.customer.charAt(0) }}</div>
                <span>{{ app.customer }}</span>
              </div>
            </td>
            <td>{{ app.service }}</td>
            <td>
              <div class="date-time">
                <span class="date">{{ app.date }}</span>
                <span class="time">{{ app.time }}</span>
              </div>
            </td>
            <td>
              <strong>{{ app.price }}</strong>
            </td>
            <td>
              <span class="status-badge" :class="getStatusClass(app.status)">
                {{ app.status }}
              </span>
            </td>
            <td class="text-right">
              <button class="icon-btn" title="Edit">✏️</button>
              <button class="icon-btn delete" title="Delete">🗑️</button>
            </td>
          </tr>
        </tbody>
      </table>

      <div v-if="filteredAppointments.length === 0" class="empty-state">
        <div class="empty-icon">📅</div>
        <p>No appointments found matching your criteria.</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.appointments-container {
  max-width: 1200px;
  margin: 0 auto;
}

.header-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.title {
  font-size: 2rem;
  font-weight: 800;
  color: #1e293b;
  margin: 0 0 0.5rem 0;
}

.subtitle {
  color: #64748b;
  margin: 0;
}

.add-btn {
  background: #2563eb;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 10px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.add-btn:hover {
  background: #1d4ed8;
  transform: translateY(-1px);
}

.filters-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  gap: 1.5rem;
}

.search-wrapper {
  position: relative;
  flex: 1;
  max-width: 400px;
}

.search-icon {
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  color: #94a3b8;
}

.search-input {
  width: 100%;
  padding: 0.75rem 1rem 0.75rem 2.75rem;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  background: white;
  font-size: 0.95rem;
  outline: none;
  transition: all 0.2s;
}

.search-input:focus {
  border-color: #2563eb;
  box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.1);
}

.filter-group {
  display: flex;
  align-items: center;
  gap: 10px;
}

.filter-group label {
  font-weight: 600;
  color: #475569;
  font-size: 0.9rem;
}

.status-select {
  padding: 0.6rem 1rem;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  background: white;
  color: #1e293b;
  font-size: 0.9rem;
  outline: none;
  cursor: pointer;
}

.table-card {
  background: white;
  border-radius: 16px;
  border: 1px solid #e2e8f0;
  overflow: hidden;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
}

.appointments-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
}

.appointments-table th {
  background: #f8fafc;
  padding: 1rem 1.5rem;
  font-size: 0.85rem;
  font-weight: 700;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  border-bottom: 1px solid #e2e8f0;
}

.appointments-table td {
  padding: 1.25rem 1.5rem;
  border-bottom: 1px solid #f1f5f9;
  color: #334155;
  vertical-align: middle;
}

.customer-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.customer-avatar {
  width: 32px;
  height: 32px;
  background: #e2e8f0;
  color: #475569;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 0.8rem;
}

.date-time {
  display: flex;
  flex-direction: column;
}

.date {
  font-weight: 600;
  color: #1e293b;
}

.time {
  font-size: 0.85rem;
  color: #64748b;
}

.status-badge {
  padding: 0.35rem 0.85rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: capitalize;
}

.status-badge.confirmed {
  background: #f0fdf4;
  color: #16a34a;
}
.status-badge.pending {
  background: #fffbeb;
  color: #d97706;
}
.status-badge.completed {
  background: #eff6ff;
  color: #2563eb;
}
.status-badge.cancelled {
  background: #fef2f2;
  color: #dc2626;
}

.text-right {
  text-align: right;
}

.icon-btn {
  background: none;
  border: none;
  padding: 6px;
  margin-left: 8px;
  cursor: pointer;
  border-radius: 6px;
  transition: all 0.2s;
  font-size: 1.1rem;
}

.icon-btn:hover {
  background: #f1f5f9;
}
.icon-btn.delete:hover {
  background: #fef2f2;
}

.empty-state {
  padding: 4rem 2rem;
  text-align: center;
  color: #94a3b8;
}

.empty-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

@media (max-width: 768px) {
  .filters-bar {
    flex-direction: column;
    align-items: stretch;
  }

  .search-wrapper {
    max-width: 100%;
  }
}
</style>
