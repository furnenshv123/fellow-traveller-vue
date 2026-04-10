<script lang="ts" setup>
const selectedPlaces = ref<number | null>(1)
const route = useRoute()
const loadingStore = useIsLoadingStorePassenger()
const ridesStore = useMyRidePassengerStore()
await ridesStore.getRideById(Number(route.params.id))
const ride = ridesStore.selectedRide
await ridesStore.getDriverProfileById(ride?.driver_profile_id!)
const driver = ridesStore.driverProfile
const createRequset = async (e: Event) => {
    e.preventDefault()


    const result = await ridesStore.createRequest({
        ride_id: ride?.id!,
        seats_requested: selectedPlaces.value!
    })

    if (result.success) {
        await navigateTo('/', { replace: true })
    }
}
</script>


<template>
    <div class="bg-background ">
        <div class="flex items-stretch justify-center  gap-6 p-8">
            <div class="w-1/2 max-h-40 rounded-xl bg-white shadow-lg p-4 ">
                <div v-if="loadingStore.isLoading" class="flex justify-center items-center py-12">
                    <UiSpinner class="w-12 h-12 text-primary" />
                </div>

                <div v-else-if="ridesStore.error"
                    class="bg-destructive/10 border border-destructive text-destructive rounded-md p-6 text-center">
                    <Icon name="mdi:alert-circle" class="w-12 h-12 mx-auto mb-3" />
                    <h3 class="text-lg font-semibold mb-2">Ошибка</h3>
                    <p class="text-sm">{{ ridesStore.error }}</p>
                    <UiButton @click="$router.back()" class="mt-4" variant="outline">
                        Вернуться назад
                    </UiButton>
                </div>

                <div v-else-if="ride" class="flex flex-col justify-between h-full">
                    <div class="flex items-center justify-between">
                        <p class="text-on-white text-sm">Маршрут: <span class="text-primary">{{ ride.from_point.name }}
                                - {{
                                    ride.to_point.name }}</span></p>
                        <p class="text-on-white text-sm">Расстояние <span class="text-primary">{{ ride.distance_km
                                }}</span></p>
                        <div class="flex items-center gap-2">

                            <p class="text-on-white text-sm">{{ ride.driver_name }}</p>
                        </div>
                    </div>
                    <div class="flex items-center justify-between">
                        <p class="text-on-white text-sm">Цена: {{ ride.price }} BYN</p>
                        <p class="text-on-white text-sm">Время: {{ ride.time }}</p>
                        <p class="text-on-white text-sm">Свободных мест: {{ ride.available_places }}</p>
                    </div>
                </div>
            </div>
            <div class="w-1/2 max-h-40 rounded-xl bg-white shadow-lg p-4 ">
                <p class="text-md text-on-white">Выбрать количество мест</p>
                <UiNumberField v-model="selectedPlaces" :min="1" :max="ride?.available_places">
                    <UiLabel>Цена</UiLabel>
                    <UiNumberFieldContent>
                        <UiNumberFieldDecrement class="text-on-white" />
                        <UiNumberFieldInput class="text-on-white" />
                        <UiNumberFieldIncrement class="text-on-white" />
                    </UiNumberFieldContent>
                </UiNumberField>
                <div class="mb-4"></div>
                <UiButton @click="createRequset" class="w-full bg-primary text-foreground hover:bg-primary/90">
                    Забронировать
                </UiButton>
            </div>
        </div>
        <div class="rounded-xl bg-white shadow-lg p-8 md:w-fit mx-auto">
            <div v-if="loadingStore.isLoading" class="flex justify-center items-center py-12">
                <UiSpinner class="w-12 h-12 text-primary" />
            </div>
            <div v-else-if="ridesStore.error"
                class="bg-destructive/10 border border-destructive text-destructive rounded-md p-6 text-center">
                <Icon name="mdi:alert-circle" class="w-12 h-12 mx-auto mb-3" />
                <h3 class="text-lg font-semibold mb-2">Ошибка</h3>
                <p class="text-sm">{{ ridesStore.error }}</p>

            </div>
            <div v-else-if="driver">
                <div class="flex items-center gap-6">
                    <NuxtImg :src="driver.photo_url" alt="/avatar.svg" class="rounded-full w-12 h-12 object-cover" />

                    <p class="text-on-white text-sm">{{ driver.full_name }}</p>

                    <Icon name='mdi:star' class="h-6 w-6 text-yellow-300"></Icon>
                    <p class="text-on-white text-sm">{{ driver.avg_rating }}</p>
                </div>
                <div class="flex items-center justify-between gap-5">
                    <p class="text-on-white text-sm">Телефон: <span class="text-primary">{{ driver.phone }} </span></p>
                    <p class="text-on-white text-sm">{{ driver.car_model }} Цвет: {{ driver.car_color }}</p>
                    <p class="text-on-white text-sm">{{ driver.car_license }}</p>
                </div>

            </div>

        </div>


    </div>
</template>


<style></style>
