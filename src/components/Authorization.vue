<script setup lang="ts">
import DataWithTitle from './DataWithTitle.vue'
</script>

<template>
  <DataWithTitle title="Авторизация">
    <div class="p-3 gray">
      <div class="mb-2">
        <input type="text" class="form-control" placeholder="Логин">
      </div>
      <div class="mb-3">
        <input type="password" class="form-control" placeholder="Пароль">
      </div>
      <div class="d-grid gap-2">
        <button class="btn btn-primary" type="button">Войти</button>
        <button class="btn btn-outline-secondary" type="button">Регистрация</button>
      </div>
    </div>
  </DataWithTitle>
</template>

