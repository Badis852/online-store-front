<script setup lang="ts">
import DataWithTitle from './DataWithTitle.vue'
import { reactive, watch } from 'vue'

const props = defineProps<{
  modelValue: { minPrice: string; maxPrice: string; type: string }
}>()

const emit = defineEmits(['update:modelValue', 'reset'])

const localFilters = reactive({ ...props.modelValue })

watch(
  () => props.modelValue,
  (newVal) => {
    localFilters.minPrice = newVal.minPrice
    localFilters.maxPrice = newVal.maxPrice
    localFilters.type = newVal.type
  },
  { deep: true }
)

watch(
  localFilters,
  (newVal) => {
    emit('update:modelValue', { ...newVal })
  },
  { deep: true }
)

const handleReset = () => {
  emit('reset')
}
</script>

<template>
  <DataWithTitle title="Выбор по параметрам">
    <div class="p-3 bg-light">
      <p class="ms-2 mb-1 fw-bold">Стоимость:</p>
      <div class="row m-2 mb-4 text-nowrap align-items-center">
        <div class="col-5">
          от <input v-model="localFilters.minPrice" class="form-control form-control-sm" type="number" min="0" placeholder="0" />
        </div>
        <div class="col-5">
          до <input v-model="localFilters.maxPrice" class="form-control form-control-sm" type="number" min="0" placeholder="999999" />
        </div>
        <div class="col-2 text-muted">руб.</div>
      </div>

      <p class="ms-2 mb-1 fw-bold">Тип тура:</p>
      <select v-model="localFilters.type" class="m-3 form-select form-select-sm">
        <option value="Все">Все типы</option>
        <option value="Пляжный">Пляжный</option>
        <option value="Экскурсионный">Экскурсионный</option>
        <option value="Горнолыжный">Горнолыжный</option>
        <option value="Активный">Активный</option>
        <option value="Экотуризм">Экотуризм</option>
        <option value="Круиз">Круиз</option>
      </select>

      <div class="text-center mt-4">
        <button type="button" @click="handleReset" class="btn btn-outline-secondary btn-sm w-100">
          Сбросить фильтры
        </button>
      </div>
    </div>
  </DataWithTitle>
</template>