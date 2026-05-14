<script setup>
import { ref, computed } from 'vue'

const barbershops = [
  { id: 1, place: 'thika', phonenumber: '0732123123' },
  { id: 2, place: 'kisumu', phonenumber: '0732123123' },
  { id: 3, place: 'mombasa', phonenumber: '0732123123' },
  { id: 4, place: 'nairobi', phonenumber: '0732123123' },
  { id: 5, place: 'Nakuru', phonenumber: '0732123123' },
  { id: 6, place: 'kampala', phonenumber: '0732123123' },
]

const searchQuery = ref('')

const filteredBarbershops = computed(() => {
  return barbershops.filter((shop) =>
    shop.place.toLowerCase().includes(searchQuery.value.toLowerCase()),
  )
})
</script>

<template>
  <h1>Barbershops</h1>
  <input
    v-model="searchQuery"
    type="text"
    name="search"
    id="search"
    placeholder="Search locations..."
    class="search"
  />
  <div class="grid-container">
    <div v-for="shop in filteredBarbershops" :key="shop.id" class="location">
      <p><strong>ID:</strong> {{ shop.id }}</p>
      <p><strong>Location:</strong> {{ shop.place }}</p>
      <p><strong>Phone:</strong> {{ shop.phonenumber }}</p>
    </div>
  </div>
</template>

<style scoped>
.search {
  width: 100%;
  max-width: 400px;
  padding: 12px 20px;
  margin: 20px 0;
  border: 2px solid #e0e0e0;
  border-radius: 25px;
  font-size: 1rem;
  transition:
    border-color 0.3s,
    box-shadow 0.3s;
  outline: none;
}

.search:focus {
  border-color: #3498db;
  box-shadow: 0 0 8px rgba(52, 152, 219, 0.2);
}

.grid-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 25px;
  padding: 20px 0;
}

.location {
  background-color: #ffffff;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  transition:
    transform 0.2s,
    box-shadow 0.2s;
  border: 1px solid #f0f0f0;
}

.location:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 15px rgba(0, 0, 0, 0.1);
}

.location p {
  margin: 8px 0;
  color: #2c3e50;
}

.location strong {
  color: #34495e;
}
</style>
