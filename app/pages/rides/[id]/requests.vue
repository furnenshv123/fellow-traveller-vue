<script setup lang="ts">
definePageMeta({
    middleware: 'auth'
})

const route = useRoute()
const driverStore = useMyRideDriverStore()
const loadingStore = useIsLoadingStoreDriver()

const rideId = Number(route.params.id)

await driverStore.getRideRequests(rideId)

const handleAccept = async (requestId: number) => {
    const result = await driverStore.acceptRideRequest(requestId)

    if (result.success) {
        console.log('Request accepted')
    }
}

const handleReject = async (requestId: number) => {
    if (!confirm('Вы уверены, что хотите отклонить эту заявку?')) {
        return
    }

    const result = await driverStore.rejectRideRequest(requestId)

    if (result.success) {
        console.log('Request rejected')
    }
}

const getStatusText = (status: string) => {
    switch (status) {
        case 'pending':
            return 'Ожидает ответа'
        case 'accepted':
            return 'Принята'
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
</script>

<template>
    <div class="bg-background min-h-screen p-8">
        <div class="max-w-4xl mx-auto">
            <div class="flex items-center justify-between mb-6">
                <h1 class="text-3xl font-bold text-on-white">Заявки на поездку</h1>
                <UiButton @click="$router.back()" variant="outline" class="text-on-white">
                    <Icon name="mdi:arrow-left" class="mr-2" />
                    Назад
                </UiButton>
            </div>

            <div v-if="loadingStore.isLoading" class="flex justify-center items-center py-12">
                <UiSpinner class="w-12 h-12 text-primary" />
            </div>

            <div v-else-if="driverStore.error"
                class="bg-destructive/10 border border-destructive text-destructive rounded-md p-6">
                <Icon name="mdi:alert-circle" class="w-12 h-12 mx-auto mb-3" />
                <h3 class="text-lg font-semibold mb-2 text-center">Ошибка</h3>
                <p class="text-sm text-center">{{ driverStore.error }}</p>
            </div>

            <div v-else-if="driverStore.selectedRideRequests.length === 0"
                class="bg-white rounded-xl shadow-lg p-12 text-center">
                <Icon name="mdi:account-question" class="w-24 h-24 mx-auto mb-4 text-muted-foreground" />
                <h3 class="text-xl font-semibold text-on-white mb-2">Пока нет заявок</h3>
                <p class="text-muted-foreground">Заявки появятся здесь, когда пассажиры забронируют места</p>
            </div>

            <div v-else class="space-y-4">
                <div v-for="request in driverStore.selectedRideRequests" :key="request.id"
                    class="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                    <div class="flex items-start justify-between gap-6">
                        <!-- Passenger Info -->
                        <div class="flex items-start gap-4 flex-1">
                            <NuxtImg :src="request.passenger_photo || '/avatar.svg'" alt="Passenger"
                                class="w-16 h-16 rounded-full object-cover border-2 border-primary/20" />

                            <div class="flex-1 space-y-2">
                                <div>
                                    <h3 class="text-xl font-semibold text-on-white">{{ request.passenger_name }}</h3>
                                    <p class="text-muted-foreground text-sm">{{ request.passenger_phone }}</p>
                                </div>

                                <div class="flex items-center gap-4 text-sm">
                                    <div>
                                        <span class="text-muted-foreground">Запрошено мест:</span>
                                        <span class="text-on-white font-semibold ml-2 text-lg">{{
                                            request.seats_requested }}</span>
                                    </div>
                                    <div>
                                        <span class="text-muted-foreground">Дата заявки:</span>
                                        <span class="text-on-white ml-2">{{ new
                                            Date(request.created_at).toLocaleDateString('ru-RU') }}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="flex flex-col items-end gap-4">
                            <span
                                :class="['px-4 py-2 rounded-full text-sm font-medium', getStatusColor(request.status)]">
                                {{ getStatusText(request.status) }}
                            </span>

                            <div v-if="request.status === 'pending'" class="flex gap-2">
                                <UiButton @click="handleAccept(request.id)"
                                    class="bg-green-600 hover:bg-green-700 text-white" size="sm">
                                    <Icon name="mdi:check-circle" class="mr-2" />
                                    Принять
                                </UiButton>
                                <UiButton @click="handleReject(request.id)" variant="destructive" size="sm">
                                    <Icon name="mdi:close-circle" class="mr-2" />
                                    Отклонить
                                </UiButton>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
