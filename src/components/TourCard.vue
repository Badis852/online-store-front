<script setup lang="ts">
import { useRouter } from 'vue-router'
import { cart } from '@/utils/cart'

const props = defineProps<{
  title: string
  price: number
  image: string
  tourId: number
}>()

const router = useRouter()

const formatPrice = (price: number) => {
  return price.toLocaleString('ru-RU') + ' руб.'
}

const goToDetail = () => {
  router.push({ name: 'tour-detail', params: { id: props.tourId } })
}

const addToCart = () => {
  cart.addItem({
    name: props.title,
    price: props.price,
    image: props.image
  })
}
</script>

<template>
  <div class="card h-100 shadow-sm" style="width: 18rem;">
    <a href="#" @click.prevent="goToDetail">
      <img :src="image" :alt="title" class="card-img-top" style="height: 180px; object-fit: cover;" />
    </a>
    <div class="card-body d-flex flex-column text-center">
      <h5 class="card-title">
        <a href="#" @click.prevent="goToDetail" class="text-primary text-decoration-none">{{ title }}</a>
      </h5>
      <p class="card-text flex-grow-1">
        Цена: <span class="fw-bold fs-5 text-dark">{{ formatPrice(price) }}</span>
      </p>
      <a href="#" @click.prevent="goToDetail" class="link-secondary small text-decoration-none mb-2">подробнее...</a>
      <button @click="addToCart" class="btn btn-success mt-auto">
        Добавить в корзину
      </button>
    </div>
  </div>
</template>