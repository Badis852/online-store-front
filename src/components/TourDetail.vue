<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { cart } from '@/utils/cart'
import { tours } from '@/data/tours'

const route = useRoute()
const router = useRouter()

const tourId = computed(() => Number(route.params.id))
const tour = computed(() => tours.find(t => t.id === tourId.value))

const currentImageIndex = ref(0)

const currentImage = computed(() => {
  if (!tour.value) return ''
  return tour.value.images[currentImageIndex.value]
})

const nextImage = () => {
  if (!tour.value) return
  currentImageIndex.value = (currentImageIndex.value + 1) % tour.value.images.length
}

const prevImage = () => {
  if (!tour.value) return
  currentImageIndex.value = (currentImageIndex.value - 1 + tour.value.images.length) % tour.value.images.length
}

const goToImage = (index: number) => {
  currentImageIndex.value = index
}

const formatPrice = (price: number) => {
  return price.toLocaleString('ru-RU') + ' руб.'
}

const addToCart = () => {
  if (tour.value) {
    cart.addItem({
      name: tour.value.name,
      price: tour.value.price,
      image: tour.value.image
    })
  }
}

const goBack = () => {
  router.push('/')
}
</script>

<template>
  <div v-if="tour" class="tour-detail">
    <button @click="goBack" class="btn btn-outline-secondary mb-3">
      ← Назад к списку
    </button>

    <div class="row">
      <div class="col-md-6">
        <div class="card shadow-sm">
          <div class="position-relative">
            <img
              :src="currentImage"
              :alt="tour.name"
              class="card-img-top"
              style="height: 400px; object-fit: cover;"
            />
            <button
              v-if="tour.images.length > 1"
              class="btn btn-light position-absolute top-50 start-0 translate-middle-y"
              @click="prevImage"
              style="border-radius: 50%; width: 40px; height: 40px;"
            >
              ‹
            </button>
            <button
              v-if="tour.images.length > 1"
              class="btn btn-light position-absolute top-50 end-0 translate-middle-y"
              @click="nextImage"
              style="border-radius: 50%; width: 40px; height: 40px;"
            >
              ›
            </button>
          </div>

          <div v-if="tour.images.length > 1" class="card-body p-2">
            <div class="d-flex gap-2 justify-content-center">
              <img
                v-for="(img, index) in tour.images"
                :key="index"
                :src="img"
                :alt="`${tour.name} ${index + 1}`"
                class="thumbnail"
                :class="{ active: currentImageIndex === index }"
                @click="goToImage(index)"
                style="width: 80px; height: 60px; object-fit: cover; cursor: pointer; border: 2px solid transparent; border-radius: 4px;"
              />
            </div>
          </div>
        </div>
      </div>

      <div class="col-md-6">
        <div class="card shadow-sm h-100">
          <div class="card-body">
            <h2 class="card-title text-primary mb-3">{{ tour.name }}</h2>

            <div class="mb-3">
              <span class="badge bg-info me-2">{{ tour.type }}</span>
            </div>

            <p class="card-text text-muted mb-4">{{ tour.description }}</p>

            <div class="price-section mb-4 p-3 bg-light rounded">
              <div class="d-flex justify-content-between align-items-center">
                <span class="fs-5">Цена:</span>
                <span class="fs-3 fw-bold text-success">{{ formatPrice(tour.price) }}</span>
              </div>
            </div>

            <button @click="addToCart" class="btn btn-success btn-lg w-100">
              Добавить в корзину
            </button>
          </div>
        </div>
      </div>
    </div>

    <div class="row mt-4">
      <div class="col-12">
        <div class="card shadow-sm">
          <div class="card-header bg-primary text-white">
            <h4 class="mb-0">Характеристики тура</h4>
          </div>
          <div class="card-body">
            <table class="table table-hover mb-0">
              <tbody>
                <tr>
                  <td class="fw-bold" style="width: 40%;">Продолжительность</td>
                  <td>{{ tour.characteristics.duration }}</td>
                </tr>
                <tr>
                  <td class="fw-bold">Размер группы</td>
                  <td>{{ tour.characteristics.groupSize }}</td>
                </tr>
                <tr>
                  <td class="fw-bold">Проживание</td>
                  <td>{{ tour.characteristics.accommodation }}</td>
                </tr>
                <tr>
                  <td class="fw-bold">Питание</td>
                  <td>{{ tour.characteristics.meals }}</td>
                </tr>
                <tr>
                  <td class="fw-bold">Транспорт</td>
                  <td>{{ tour.characteristics.transport }}</td>
                </tr>
                <tr>
                  <td class="fw-bold">Сложность</td>
                  <td>{{ tour.characteristics.difficulty }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div v-else class="text-center py-5">
    <h3 class="text-muted">Тур не найден</h3>
    <button @click="goBack" class="btn btn-primary mt-3">Вернуться на главную</button>
  </div>
</template>

<style scoped>
.tour-detail {
  animation: fadeIn 0.3s ease-in;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.thumbnail { transition: all 0.2s ease; }
.thumbnail:hover { transform: scale(1.05); }
.thumbnail.active {
  border-color: #2196F3 !important;
  box-shadow: 0 2px 8px rgba(33, 150, 243, 0.3);
}

.price-section { border-left: 4px solid #28a745; }
table td { padding: 12px 15px; }
table tr:hover { background-color: #f8f9fa; }
</style>