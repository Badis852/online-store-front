<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import TourCard from '@/components/TourCard.vue'
import { tours } from '@/data/tours'

const filters = ref({ minPrice: '', maxPrice: '', type: 'Все' })
const currentPage = ref(1)
const itemsPerPage = 10

const filteredTours = computed(() => {
  return tours.filter(tour => {
    const min = filters.value.minPrice ? Number(filters.value.minPrice) : 0
    const max = filters.value.maxPrice ? Number(filters.value.maxPrice) : Infinity
    const matchMin = tour.price >= min
    const matchMax = tour.price <= max
    const matchType = filters.value.type === 'Все' || tour.type === filters.value.type
    return matchMin && matchMax && matchType
  })
})

watch(filteredTours, () => {
  currentPage.value = 1
})

const totalPages = computed(() => Math.ceil(filteredTours.value.length / itemsPerPage))

const paginatedTours = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  return filteredTours.value.slice(start, start + itemsPerPage)
})

const changePage = (page: number) => {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}
</script>

<template>
  <div>
    <nav aria-label="breadcrumb" class="mb-3">
      <ol class="breadcrumb">
        <li class="breadcrumb-item"><a href="#" class="text-decoration-none">Главная</a></li>
        <li class="breadcrumb-item active" aria-current="page">Лидеры продаж</li>
      </ol>
    </nav>

    <h2 class="text-center mb-4" style="color: #2196F3;">Лидеры продаж</h2>

    <div class="text-center text-muted mb-3">
      Найдено туров: <strong>{{ filteredTours.length }}</strong>
    </div>

    <div class="d-flex flex-wrap justify-content-center">
      <TourCard
        v-for="tour in paginatedTours"
        :key="tour.id"
        :tour-id="tour.id"
        :title="tour.name"
        :price="tour.price"
        :image="tour.image"
      />
    </div>

    <div v-if="paginatedTours.length === 0" class="text-center py-5">
      <h5 class="text-muted">По вашим параметрам ничего не найдено</h5>
    </div>

    <nav aria-label="Page navigation" class="mt-4" v-if="totalPages > 1">
      <ul class="pagination justify-content-center">
        <li class="page-item" :class="{ disabled: currentPage === 1 }">
          <a class="page-link" href="#" @click.prevent="changePage(currentPage - 1)">Назад</a>
        </li>
        <li v-for="page in totalPages" :key="page" class="page-item" :class="{ active: currentPage === page }">
          <a class="page-link" href="#" @click.prevent="changePage(page)">{{ page }}</a>
        </li>
        <li class="page-item" :class="{ disabled: currentPage === totalPages }">
          <a class="page-link" href="#" @click.prevent="changePage(currentPage + 1)">Вперед</a>
        </li>
      </ul>
    </nav>
  </div>
</template>

<style scoped>
.page-link { color: #28a745; }
.page-item.active .page-link { background-color: #28a745; border-color: #28a745; color: white; }
.page-item.disabled .page-link { color: #6c757d; }
</style>