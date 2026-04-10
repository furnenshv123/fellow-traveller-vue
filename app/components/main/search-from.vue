<script lang="ts" setup>
import type { Point } from '~/types/points';
const ridesStore = useMyRidePassengerStore()
const fromPoint = ref<Point | null>(null)
const toPoint = ref<Point | null>(null)
const date = ref<Date | null>(null)
const showError = ref(false)
const authStore = useAuthStore()
const isDriver = computed(() => authStore.isDriver)
const isDisabled = computed(() => {
  if (!fromPoint.value || !toPoint.value) {
    return true
  }

  if (fromPoint.value.id === toPoint.value.id) {
    return true
  }

  return false
})

const errorMessage = computed(() => {
  if (!showError.value) return null

  if (!fromPoint.value) return 'Выберите пункт отправления'
  if (!toPoint.value) return 'Выберите пункт назначения'
  if (fromPoint.value.id === toPoint.value.id) {
    return 'Пункты отправления и назначения не могут совпадать'
  }
  return null
})

watch([fromPoint, toPoint], () => {
  showError.value = false
})

const handleSearch = () => {
  if (isDisabled.value) {
    showError.value = true
    return
  }

  showError.value = false
  ridesStore.searchRides(fromPoint.value?.id!, toPoint.value?.id!, date.value!)
}
</script>

<template>
  <div class="relative m-16">
    <NuxtImg src="/main.svg" class="w-full h-auto" />

    <div class="absolute inset-0 flex flex-col py-10 px-10 max-w-2xl">
      <p class="text-2xl font-bold text-white mb-4">
        Твоя дорога - твоя компания
      </p>
      <p class="text-lg text-white/90">
        Мы соединяем водителей, которые едут по своим делам, и попутчиков, ищущих выгодный и удобный способ добраться до
        цели.
      </p>
    </div>
    <p v-if="errorMessage" class="place-self-center text-sm text-destructive mt-2">
      {{ errorMessage }}
    </p>
    <div v-if="!isDriver" class="absolute bottom-10 left-0 right-0 flex justify-center gap-4">
      <main-way-combo-box v-model="fromPoint" placeholder="Откуда" />
      <main-way-combo-box v-model="toPoint" placeholder="Куда" />
      <UiDatePicker class="text-foreground" v-model="date" />
      <UiButton @click="handleSearch">Найти</UiButton>
    </div>

  </div>
</template>



<style></style>