<script lang="ts" setup>
import type { Ride } from '~/types/rides'

const props = defineProps<{
  ride: Ride
}>()

const goToRide = () => {
  navigateTo(`/rides/${props.ride.id}`)
}
</script>

<template>
  <div @click="goToRide" class="rounded-xl bg-white shadow-lg p-4 hover:shadow-2xl hover:bg-primary-muted/20
       active:scale-[0.98]
       transition-all duration-200
       cursor-pointer">
    <div class="flex items-center justify-between">
      <p class="text-on-white text-sm">Маршрут: <span class="text-primary">{{ ride.from_point.name }} - {{
        ride.to_point.name }}</span></p>
      <div class="flex items-center gap-2">
        <NuxtImg :src="ride.driver_photo" alt="/avatar.svg" class="rounded-full w-12 h-12 object-cover" />

        <p class="text-on-white text-sm">{{ ride.driver_name }}</p>
      </div>
    </div>
    <div class="mb-10"></div>
    <div class="flex items-center justify-between">
      <p class="text-on-white text-sm">Цена: {{ ride.price }} BYN</p>
      <p class="text-on-white text-sm">Время: {{ ride.time }}</p>
      <p class="text-on-white text-sm">Свободных мест: {{ ride.available_places }}</p>
    </div>
  </div>
</template>



<style></style>