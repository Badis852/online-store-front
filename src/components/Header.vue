<script setup lang="ts">
import { RouterLink } from 'vue-router'
import Search from './Search.vue'
</script>

<template>
  <div class="row mb-1">
    <div class="col-2">
      <RouterLink to="/">
        <img class="logo" src="/images/header/logo.jpg" alt="Интернет-турагенство"/>
      </RouterLink>
    </div>
    <div class="center col-5">
      <h1> Интернет-турагенство </h1>
    </div>
    <div class="col">
       <div class="head-contact float-end m-2">
        <div class="contact-card bg-light border border-light-subtle rounded-bottom-3 text-end p-2 pe-5 ps-3">
          <div class="contact-content">
            <div class="contact-item mb-2">
              <p class="contact-text mb-1 small">
                <strong class="fs-6 fw-normal">Телефон:</strong><br />
                <span class="fs-4 fw-bold text-primary">8 (800) 555-35-35</span>
              </p>
            </div>

            <div class="contact-item">
              <p class="contact-text mb-0 small">
                <strong class="fs-6 fw-normal">Режим работы:</strong><br />
                Будние дни: с 9:00 до 18:00<br />
                Суббота, Воскресенье - выходные
              </p>
            </div>
          </div>
        </div>
      </div>
      <Search/>
    </div>
  </div>

  <div class="row mt-2">
    <div class="col-12">
      <nav class="d-flex gap-2">
        <RouterLink to="/" class="header-btn flex-fill">Главная</RouterLink>
        <RouterLink to="/about" class="header-btn flex-fill">О магазине</RouterLink>
        <RouterLink to="/payment" class="header-btn flex-fill">Оплата и доставка</RouterLink>
        <RouterLink to="/credit" class="header-btn flex-fill">Покупка в кредит</RouterLink>
        <RouterLink to="/delivery" class="header-btn flex-fill">Доставка</RouterLink>
      </nav>
    </div>
  </div>
</template>

<style scoped>
.header-btn {
  background-color: #28a745; /* Базовый зеленый цвет */
  color: #ffffff;
  text-align: center;
  padding: 12px 15px;
  text-decoration: none;
  font-weight: 500;
  font-size: 1rem;
  border-radius: 6px;
  border: none;
  transition: background-color 0.3s ease, transform 0.1s ease;

  display: flex;
  align-items: center;
  justify-content: center;
}

.header-btn, .header-btn:hover, .header-btn:focus, .header-btn:active {
  text-decoration: none;
  color: #ffffff;
}

.header-btn:hover {
  background-color: #218838; /* Более темный и насыщенный зеленый */
}

.header-btn:active {
  transform: scale(0.98);
}

.header-btn.router-link-exact-active {
  background-color: #1e7e34;
  box-shadow: inset 0 3px 5px rgba(0,0,0,0.125);
}
</style>