<script setup lang="ts">
definePageMeta({
    middleware: 'auth'
})

const ridesStore = useMyRidePassengerStore()
const loadingStore = useIsLoadingStorePassenger()
const profileStore = useProfileStore()
const { generateRidesPdf } = usePdfGenerator()

// Load booked rides and profile
await ridesStore.getMyBookedRides()
await profileStore.getPassengerProfile()

const handleCancel = async (requestId: number) => {
    if (!confirm('Вы уверены, что хотите отменить эту поездку?')) {
        return
    }

    const result = await ridesStore.cancelRideRequest(requestId)

    if (result.success) {
        // Ride already removed from store
        console.log('Ride canceled successfully')
    }
}

const getStatusText = (status: string) => {
    switch (status) {
        case 'pending':
            return 'Ожидает подтверждения'
        case 'accepted':
            return 'Подтверждена'
        case 'rejected':
            return 'Отклонена'
        default:
            return status
    }
}

const getStatusColor = (status: string) => {
    switch (status) {
        case 'pending':
            return 'text-yellow-600 bg-yellow-50'
        case 'accepted':
            return 'text-green-600 bg-green-50'
        case 'rejected':
            return 'text-red-600 bg-red-50'
        default:
            return 'text-gray-600 bg-gray-50'
    }
}

const handleExportPdf = () => {
    const passengerName = profileStore.passengerProfile?.full_name || 'Пассажир'
    generateRidesPdf(ridesStore.bookedRides, passengerName)
}
</script>

<template>
    <div class="bg-background min-h-screen p-8">
        <div class="max-w-4xl mx-auto">
            <div class="flex items-center justify-between mb-6">
                <h1 class="text-3xl font-bold text-on-white">Мои поездки</h1>
                <div class="flex gap-3">
                    <UiButton @click="handleExportPdf" class="bg-primary text-foreground hover:bg-primary/90"
                        :disabled="!ridesStore.bookedRides.length || loadingStore.isLoading">
                        <Icon name="mdi:file-pdf-box" class="mr-2" />
                        Экспорт в PDF
                    </UiButton>
                    <UiButton @click="$router.push('/')" variant="outline" class="text-on-white">
                        <Icon name="mdi:arrow-left" class="mr-2" />
                        Назад
                    </UiButton>
                </div>
            </div>

            <div v-if="loadingStore.isLoading" class="flex justify-center items-center py-12">
                <UiSpinner class="w-12 h-12 text-primary" />
            </div>

            <div v-else-if="ridesStore.error"
                class="bg-destructive/10 border border-destructive text-destructive rounded-md p-6">
                <Icon name="mdi:alert-circle" class="w-12 h-12 mx-auto mb-3" />
                <h3 class="text-lg font-semibold mb-2 text-center">Ошибка</h3>
                <p class="text-sm text-center">{{ ridesStore.error }}</p>
            </div>

            <div v-else-if="ridesStore.bookedRides.length === 0" class="bg-white rounded-xl shadow-lg p-12 text-center">
                <Icon name="mdi:car-off" class="w-24 h-24 mx-auto mb-4 text-muted-foreground" />
                <h3 class="text-xl font-semibold text-on-white mb-2">У вас пока нет забронированных поездок</h3>
                <p class="text-muted-foreground mb-6">Найдите подходящую поездку на главной странице</p>
                <UiButton @click="$router.push('/')" class="bg-primary text-foreground hover:bg-primary/90">
                    Найти поездку
                </UiButton>
            </div>

            <div v-else class="space-y-4">
                <div v-for="ride in ridesStore.bookedRides" :key="ride.id"
                    class="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                    <div class="flex items-start justify-between gap-6">
                        <!-- Ride Info -->
                        <div class="flex-1 space-y-3">
                            <!-- Route -->
                            <div class="flex items-center gap-3">
                                <Icon name="mdi:map-marker" class="text-primary w-5 h-5" />
                                <div>
                                    <p class="text-sm text-muted-foreground">Маршрут</p>
                                    <p class="text-lg font-semibold text-on-white">
                                        {{ ride.from_point.name }} → {{ ride.to_point.name }}
                                    </p>
                                </div>
                            </div>

                            <div class="flex items-center gap-6">
                                <div class="flex items-center gap-2">
                                    <Icon name="mdi:calendar" class="text-primary w-5 h-5" />
                                    <div>
                                        <p class="text-sm text-muted-foreground">Дата</p>
                                        <p class="text-on-white">{{ new Date(ride.date).toLocaleDateString('ru-RU') }}
                                        </p>
                                    </div>
                                </div>
                                <div class="flex items-center gap-2">
                                    <Icon name="mdi:clock" class="text-primary w-5 h-5" />
                                    <div>
                                        <p class="text-sm text-muted-foreground">Время</p>
                                        <p class="text-on-white">{{ ride.time }}</p>
                                    </div>
                                </div>
                            </div>

                            <div class="flex items-center gap-3">
                                <NuxtImg :src="ride.driver_photo || '/avatar.svg'" alt="Driver"
                                    class="w-10 h-10 rounded-full object-cover" />
                                <div>
                                    <p class="text-sm text-muted-foreground">Водитель</p>
                                    <p class="text-on-white font-medium">{{ ride.driver_name }}</p>
                                </div>
                            </div>

                            <div class="flex items-center gap-6 text-sm">
                                <div>
                                    <span class="text-muted-foreground">Мест:</span>
                                    <span class="text-on-white font-medium ml-1">{{ ride.seats_booked }}</span>
                                </div>
                                <div>
                                    <span class="text-muted-foreground">Цена:</span>
                                    <span class="text-on-white font-medium ml-1">{{ ride.price }} BYN</span>
                                </div>
                                <div>
                                    <span class="text-muted-foreground">Расстояние:</span>
                                    <span class="text-on-white font-medium ml-1">{{ ride.distance_km }} км</span>
                                </div>
                            </div>
                        </div>

                        <div class="flex flex-col items-end gap-4">
                            <span :class="['px-4 py-2 rounded-full text-sm font-medium', getStatusColor(ride.status)]">
                                {{ getStatusText(ride.status) }}
                            </span>

                            <UiButton v-if="ride.status === 'pending' || ride.status === 'accepted'"
                                @click="handleCancel(ride.id)" variant="destructive" size="sm">
                                <Icon name="mdi:close-circle" class="mr-2" />
                                Отменить
                            </UiButton>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
