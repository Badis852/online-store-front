<script setup lang="ts">
defineProps(['title'])
</script>

<template>
  <a class="fs-4 p-1 title list-group-item" aria-current="true">
    {{ title }}
  </a>
  <slot/>
</template>

<style>
.gray {
  background-color: #f7f7f7 !important;
}
.title {
  background: #f8fafb url('/images/menu-bg.jpg') 100% 70% !important;
  color: #ffffff !important;
}
</style>