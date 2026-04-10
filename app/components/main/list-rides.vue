<script lang="ts" setup>
const ridesStore = useMyRidePassengerStore()
const loadingStore = useIsLoadingStorePassenger()

</script>

<template>
  <div class="mx-16">
    <p class="text-2xl text-on-white">Список поездок</p>

    <div v-if="loadingStore.isLoading" class="flex justify-center items-center py-12">
      <UiSpinner class="w-12 h-12 text-primary" />
    </div>

    <div v-else-if="ridesStore.rides.length >= 1" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <main-ride-item v-for="ride in ridesStore.rides" :key="ride.id" :ride="ride" />
    </div>

    <div v-else>
      <p class="text-on-white text-lg place-self-center mt-12">Не найдено поездок по заданным фильтрам</p>
    </div>
  </div>
</template>



<style></style>