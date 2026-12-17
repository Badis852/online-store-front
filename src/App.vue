<template>
  <div class="container">
    <Header />

    <div class="row mt-3">
      <div class="col-3">
        <LeftBar />
      </div>

      <div class="col-6">
        <router-view />
      </div>

      <div class="col-3">
        <Filter v-if="!isCartPage" v-model="filters" @reset="resetFilters" />
        <div class="mt-3">
          <Authorization />
        </div>
        <div v-if="!isCartPage" class="mt-3">
          <Cart />
        </div>
      </div>
    </div>

    <Footer />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import Header from './components/Header.vue'
import LeftBar from './components/LeftBar.vue'
import Authorization from './components/Authorization.vue'
import Cart from './components/Cart.vue'
import Filter from './components/Filter.vue'
import Footer from './components/Footer.vue'

const route = useRoute()

const isCartPage = computed(() => route.name === 'cart')

const filters = ref({ minPrice: '', maxPrice: '', type: 'Все' })

const resetFilters = () => {
  filters.value = { minPrice: '', maxPrice: '', type: 'Все' }
}
</script>