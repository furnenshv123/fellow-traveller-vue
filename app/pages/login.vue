<script setup lang="ts">
definePageMeta({
  layout: "custom",
  middleware: 'guest',
});

const email = ref('')
const password = ref('')
const role = ref<'passenger' | 'driver'>('passenger')
const errorMessage = ref('')

const authStore = useAuthStore();
const isLoadingStore = useIsLoadingStoreAuth();

const handleLogin = async (e: Event) => {
  e.preventDefault()
  errorMessage.value = ''

  if (!email.value || !password.value) {
    errorMessage.value = 'Пожалуйста, заполните все поля'
    return
  }

  const result = await authStore.login({
    email: email.value,
    password: password.value,
    role: role.value
  })

  if (result.success) {
    await navigateTo('/', { replace: true })
  } else {
    errorMessage.value = result.error || 'Ошибка входа'
  }
}
</script>

<template>
  <div class="h-screen flex items-center justify-center bg-background p-4 overflow-hidden">
    <div class="w-full max-w-md bg-primary rounded-xl shadow-lg p-6">
      <h1 class="text-2xl font-bold text-primary-foreground mb-6">Вход</h1>

      <div v-if="errorMessage" class="mb-4 p-3 bg-destructive/10 border border-destructive rounded-md">
        <p class="text-sm text-destructive">{{ errorMessage }}</p>
      </div>

      <form @submit="handleLogin" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-primary-foreground mb-2">Email</label>
          <UiInput v-model="email" placeholder="example@mail.com" type="email" required />
        </div>

        <div>
          <label class="block text-sm font-medium text-primary-foreground mb-2">Пароль</label>
          <UiInput v-model="password" placeholder="••••••••" type="password" required />
        </div>

        <div>
          <label class="block text-sm font-medium text-primary-foreground mb-3">Роль</label>
          <UiRadioGroup v-model="role">
            <div class="flex items-center space-x-2 mb-2">
              <UiRadioGroupItem id="passenger" value="passenger" />
              <UiLabel for="passenger" class="text-primary-foreground cursor-pointer select-none active:opacity-70">
                Пассажир</UiLabel>
            </div>
            <div class="flex items-center space-x-2">
              <UiRadioGroupItem id="driver" value="driver" />
              <UiLabel for="driver" class="text-primary-foreground cursor-pointer select-none active:opacity-70">
                Водитель</UiLabel>
            </div>
          </UiRadioGroup>
        </div>

        <UiButton type="submit" :disabled="isLoadingStore.isLoading"
          class="w-full bg-primary-foreground text-primary hover:bg-primary-foreground/90">
          <div class="flex items-center" v-if="isLoadingStore.isLoading">
            <UiSpinner />
            <p>Загрузка...</p>
          </div>
          <span v-else>Войти</span>
        </UiButton>
      </form>
      <div class="mt-6 place-self-center">
        <p class="text-sm text-primary-foreground">Нет аккаунта? <NuxtLink to="/registration"
            class="font-semibold underline hover:opacity-80 active:opacity-60">
            Зарегистрироваться</NuxtLink>
        </p>
      </div>
    </div>
  </div>
</template>



<style></style>