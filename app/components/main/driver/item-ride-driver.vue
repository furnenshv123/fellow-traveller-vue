<script lang="ts" setup>
import type { Ride } from '~/types/rides';

defineProps<{
  ride: Ride
}>()

const goToRequests = (rideId: number, event: MouseEvent) => {
  event.stopPropagation()
  event.preventDefault()
  navigateTo(`/rides/${rideId}/requests`)
}
</script>


<template>
  <div class="rounded-xl bg-white shadow-lg p-4 hover:shadow-xl transition-shadow">
    <div class="flex items-center justify-between mb-4">
      <p class="text-on-white text-sm">Маршрут: <span class="text-primary font-semibold">{{ ride.from_point.name }} - {{
        ride.to_point.name }}</span></p>
      <UiButton @click="(event: MouseEvent) => goToRequests(ride.id, event)" size="sm"
        class="bg-primary text-foreground hover:bg-primary/90">
        <Icon name="mdi:account-multiple" class="mr-2" />
        Заявки
      </UiButton>
    </div>

    <div class="flex flex-wrap gap-4 items-center">
      <div class="flex items-center gap-2">
        <Icon name="mdi:cash" class="text-primary" />
        <p class="text-on-white text-sm">{{ ride.price }} BYN</p>
      </div>
      <div class="flex items-center gap-2">
        <Icon name="mdi:clock" class="text-primary" />
        <p class="text-on-white text-sm">{{ ride.time }}</p>
      </div>
      <div class="flex items-center gap-2">
        <Icon name="mdi:calendar" class="text-primary" />
        <p class="text-on-white text-sm">{{ new Date(ride.date).toLocaleDateString('ru-RU') }}</p>
      </div>
      <div class="flex items-center gap-2">
        <Icon name="mdi:seat-passenger" class="text-primary" />
        <p class="text-on-white text-sm">{{ ride.available_places }} мест</p>
      </div>
    </div>
  </div>
</template>


<style></style>