<script setup lang="ts">
import { useRouter } from 'vue-router'
import { cart } from '@/utils/cart'

const router = useRouter()

const formatPrice = (price: number) => {
  return price.toLocaleString('ru-RU') + ' руб.'
}

const goBack = () => {
  router.push('/')
}

const checkout = () => {
  alert('Заказ оформлен! Спасибо за покупку!')
  cart.clearCart()
  router.push('/')
}
</script>

<template>
  <div class="cart-page">
    <button @click="goBack" class="btn btn-outline-secondary mb-3">
      ← Назад к списку туров
    </button>

    <h2 class="text-center mb-4" style="color: #2196F3;">Корзина</h2>

    <div v-if="cart.items.length === 0" class="text-center py-5">
      <h4 class="text-muted mb-3">Корзина пуста</h4>
      <p class="text-muted">Добавьте туры из каталога</p>
      <button @click="goBack" class="btn btn-primary mt-3">Перейти к турам</button>
    </div>

    <div v-else>
      <div class="card shadow-sm">
        <div class="card-body p-0">
          <table class="table table-hover mb-0">
            <thead class="bg-light">
              <tr>
                <th style="width: 80px;">Фото</th>
                <th>Название</th>
                <th>Цена</th>
                <th style="width: 150px;">Количество</th>
                <th>Сумма</th>
                <th style="width: 100px;">Действия</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="item in cart.items" :key="item.name">
                <td>
                  <img
                    :src="item.image"
                    :alt="item.name"
                    class="rounded border"
                    style="width: 80px; height: 60px; object-fit: cover;"
                  />
                </td>
                <td class="align-middle fw-semibold">{{ item.name }}</td>
                <td class="align-middle">{{ formatPrice(item.price) }}</td>
                <td class="align-middle">
                  <div class="d-flex align-items-center gap-2">
                    <button
                      class="btn btn-sm btn-outline-secondary"
                      @click="cart.removeItem(item.name)"
                      :disabled="item.quantity <= 1"
                    >
                      −
                    </button>
                    <span class="fw-bold" style="min-width: 30px; text-align: center;">
                      {{ item.quantity }}
                    </span>
                    <button
                      class="btn btn-sm btn-outline-secondary"
                      @click="cart.addItem(item)"
                    >
                      +
                    </button>
                  </div>
                </td>
                <td class="align-middle fw-bold text-primary">
                  {{ formatPrice(item.price * item.quantity) }}
                </td>
                <td class="align-middle">
                  <button
                    class="btn btn-sm btn-outline-danger"
                    @click="cart.deleteItem(item.name)"
                    title="Удалить"
                  >
                    ✕
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="card-footer bg-light">
          <div class="d-flex justify-content-between align-items-center mb-3">
            <span class="fs-5">Итого:</span>
            <span class="fs-3 fw-bold text-success">{{ formatPrice(cart.total) }}</span>
          </div>

          <div class="d-flex gap-2">
            <button class="btn btn-outline-secondary" @click="cart.clearCart()">
              Очистить корзину
            </button>
            <button class="btn btn-primary flex-grow-1" @click="checkout">
              Оформить заказ
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cart-page { animation: fadeIn 0.3s ease-in; }

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

table td { vertical-align: middle; }
</style>