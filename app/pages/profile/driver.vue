<script setup lang="ts">
definePageMeta({
    middleware: 'auth'
})

const profileStore = useProfileStore()
const loadingStore = useIsLoadingStoreProfile()
const authStore = useAuthStore()

await profileStore.getDriverProfile()

const fullName = ref(profileStore.driverProfile?.full_name || '')
const phone = ref(profileStore.driverProfile?.phone || '')
const photoUrl = ref(profileStore.driverProfile?.photo_url || '/avatar.svg')
const carModel = ref(profileStore.driverProfile?.car_model || '')
const carColor = ref(profileStore.driverProfile?.car_color || '')
const carLicense = ref(profileStore.driverProfile?.car_license || '')

watch(() => profileStore.driverProfile, (newProfile) => {
    if (newProfile) {
        fullName.value = newProfile.full_name
        phone.value = newProfile.phone
        photoUrl.value = newProfile.photo_url || '/avatar.svg'
        carModel.value = newProfile.car_model
        carColor.value = newProfile.car_color
        carLicense.value = newProfile.car_license
    }
})

const handleSave = async () => {
    const result = await profileStore.saveDriverProfile({
        full_name: fullName.value,
        phone: phone.value,
        photo_url: photoUrl.value,
        car_model: carModel.value,
        car_color: carColor.value,
        car_license: carLicense.value,
    })

    if (result.success) {
        console.log('Profile saved successfully')
    }
}
</script>

<template>
    <div class="bg-background min-h-screen p-8">
        <div class="max-w-2xl mx-auto">
            <div class="bg-white rounded-xl shadow-lg p-8">
                <h1 class="text-2xl font-bold text-on-white mb-6">Профиль водителя</h1>

                <div v-if="loadingStore.isLoading" class="flex justify-center items-center py-12">
                    <UiSpinner class="w-12 h-12 text-primary" />
                </div>

                <div v-else-if="profileStore.error"
                    class="bg-destructive/10 border border-destructive text-destructive rounded-md p-6 mb-6">
                    <Icon name="mdi:alert-circle" class="w-6 h-6 inline-block mr-2" />
                    {{ profileStore.error }}
                </div>

                <form @submit.prevent="handleSave" class="space-y-6">
                    <!-- Photo -->
                    <div class="flex flex-col items-center gap-4">
                        <NuxtImg :src="photoUrl" alt="Profile photo"
                            class="w-32 h-32 rounded-full object-cover border-4 border-primary/20" />
                        <div class="w-full">
                            <UiLabel for="photo">URL фотографии</UiLabel>
                            <UiInput id="photo" v-model="photoUrl" type="text"
                                placeholder="https://example.com/photo.jpg" class="text-on-white" />
                        </div>
                    </div>

                    <div class="space-y-4">
                        <h3 class="text-lg font-semibold text-on-white">Личная информация</h3>

                        <div>
                            <UiLabel for="fullName">Полное имя *</UiLabel>
                            <UiInput id="fullName" v-model="fullName" type="text" placeholder="Иван Иванов" required
                                class="text-on-white" />
                        </div>

                        <div>
                            <UiLabel for="phone">Телефон *</UiLabel>
                            <UiInput id="phone" v-model="phone" type="tel" placeholder="+375 29 123 45 67" required
                                class="text-on-white" />
                        </div>
                    </div>

                    <div class="space-y-4">
                        <h3 class="text-lg font-semibold text-on-white">Информация об автомобиле</h3>

                        <div>
                            <UiLabel for="carModel">Модель автомобиля *</UiLabel>
                            <UiInput id="carModel" v-model="carModel" type="text" placeholder="Toyota Camry" required
                                class="text-on-white" />
                        </div>

                        <div>
                            <UiLabel for="carColor">Цвет *</UiLabel>
                            <UiInput id="carColor" v-model="carColor" type="text" placeholder="Черный" required
                                class="text-on-white" />
                        </div>

                        <div>
                            <UiLabel for="carLicense">Номер автомобиля *</UiLabel>
                            <UiInput id="carLicense" v-model="carLicense" type="text" placeholder="1234 AB-5" required
                                class="text-on-white" />
                        </div>
                    </div>

                    <div class="flex gap-4">
                        <UiButton type="submit" class="flex-1 bg-primary text-foreground hover:bg-primary/90"
                            :disabled="loadingStore.isLoading">
                            Сохранить
                        </UiButton>
                        <UiButton type="button" variant="outline" @click="$router.back()" class="text-on-white">
                            Отмена
                        </UiButton>
                    </div>
                </form>
            </div>
        </div>
    </div>
</template>
