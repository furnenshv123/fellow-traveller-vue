<script lang="ts" setup>
const driverStore = useMyRideDriverStore()
const loadingStore = useIsLoadingStoreDriver()
await driverStore.fetchMyRides()
</script>

<template>
  <div>
    <p class="text-2xl text-on-white">Список созданных поездок</p>

    <div v-if="loadingStore.isLoading" class="flex justify-center items-center py-12">
      <UiSpinner class="w-12 h-12 text-primary" />
    </div>
    <div class="max-h-[600px] overflow-y-auto p-4 min-w-screen/2" v-else-if="driverStore.rides.length >= 1">
      <div class="grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 gap-4">
        <main-driver-item-ride-driver v-for="ride in driverStore.rides" :key="ride.id" :ride="ride" />
      </div>
    </div>


    <div v-else>
      <p class="text-on-white text-lg place-self-center mt-12">У вас нет созданных поездок</p>
    </div>
  </div>
</template>



<style></style>