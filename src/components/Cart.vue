<script setup lang="ts">
import { useRouter } from 'vue-router'
import { cart } from '@/utils/cart'

const router = useRouter()

const formatPrice = (price: number) => {
  return price.toLocaleString('ru-RU') + ' руб.'
}

const goToCart = () => {
  router.push('/cart')
}
</script>

<template>
  <div class="card shadow-sm">
    <div class="card-header bg-light fw-bold border-bottom">
      Корзина
      <span v-if="cart.itemCount > 0" class="badge bg-primary ms-2">
        {{ cart.itemCount }}
      </span>
    </div>
    <div class="card-body p-3 bg-light">
      <div v-if="cart.items.length === 0" class="text-center text-muted py-3">
        <p class="mb-0">Корзина пуста</p>
      </div>

      <div v-else>
        <ul class="list-group list-group-flush mb-3">
          <li
            v-for="item in cart.items"
            :key="item.name"
            class="list-group-item px-0 bg-transparent d-flex align-items-center"
          >
            <img
              :src="item.image"
              :alt="item.name"
              class="rounded me-2 border"
              style="width: 50px; height: 40px; object-fit: cover;"
            />
            <div class="flex-grow-1">
              <div class="fw-semibold small">{{ item.name }}</div>
              <div class="text-muted small">
                {{ formatPrice(item.price) }} × {{ item.quantity }}
              </div>
            </div>
            <button
              type="button"
              class="btn btn-sm btn-outline-danger"
              @click="cart.deleteItem(item.name)"
              title="Убрать из корзины"
            >
              ✕
            </button>
          </li>
        </ul>

        <div class="d-flex justify-content-between align-items-center pt-2 border-top">
          <span class="fw-bold">Итого:</span>
          <span class="fw-bold fs-5 text-primary">{{ formatPrice(cart.total) }}</span>
        </div>

        <div class="d-grid gap-2 mt-3">
          <button type="button" class="btn btn-primary btn-sm" @click="goToCart">
            Оформить заказ
          </button>
          <button type="button" class="btn btn-outline-secondary btn-sm" @click="cart.clearCart()">
            Очистить корзину
          </button>
        </div>
      </div>
    </div>
  </div>
</template>