<script lang="ts" setup>
const authStore = useAuthStore()

onMounted(async () => {
  if (!authStore.user?.current_role) {
    console.log('User role is null, fetching user...')
    await authStore.fetchUser()
  }
})

const isDriver = computed(() => authStore.isDriver)

const handleSwitchRole = async (value: boolean) => {
  console.log('Switch clicked, new value:', value)
  console.log('Current role:', authStore.user?.current_role)
  await authStore.switchRole()
  console.log('After switch, new role:', authStore.user?.current_role)
}

</script>

<template>
  <div
    class="bg-background flex items-center justify-between w-full flex-nowrap px-8 pt-8 sm:px-6 md:px-[clamp(1rem,2.5vw,3rem)]">
    <NuxtLink to="/" class="flex items-center gap-2">
      <NuxtImg src="/logo.svg" class="h-8 w-auto" />
      <p class="text-2xl text-primary font">Poputka</p>
    </NuxtLink>
    <div class="flex flex-row items-center gap-16">
      <NuxtLink v-if="!isDriver" to="/my-rides"
        class="text-lg text-on-white shrink-0 cursor-pointer hover:text-primary transition-colors">
        Мои поездки
      </NuxtLink>

      <NuxtLink :to="isDriver ? '/profile/driver' : '/profile/passenger'"
        class="text-lg text-on-white shrink-0 cursor-pointer hover:text-primary transition-colors">
        Профиль
      </NuxtLink>

      <p v-if="authStore.user?.current_role" class="text-lg text-on-white shrink-0">
        Я {{ isDriver ? 'водитель' : 'пассажир' }}
      </p>


      <UiSwitch :model-value="isDriver" @update:model-value="handleSwitchRole" />
      <NuxtImg src="/avatar.svg" class="h-12 w-12 rounded-full" />
    </div>
  </div>
</template>



<style></style>