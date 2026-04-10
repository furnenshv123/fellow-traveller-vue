<script lang="ts" setup>
definePageMeta({
  middleware: 'auth',
})

const authStore = useAuthStore()
const isDriver = computed(() => authStore.isDriver)

</script>


<template>
  <div>
    <main-search-from />
    <main-list-rides v-if="!isDriver" />
    <div class="flex items-center justify-between m-16" v-else>
      <main-driver-active-rides-list />
      <main-driver-create-ride />
    </div>

    <div class="mb-20"></div>
    <div class="flex items-start justify-between mx-16">
      <p class="text-on-white text-2xl">Здесь вы сможете найти поездку</p>
      <NuxtImg src="/fellow-people.svg" class="h-auto w-1/2 " />
    </div>
    <div class="mb-20"></div>

    <footer class="bg-slate-800 text-slate-200 mt-20">
      <div class="container mx-auto px-6 py-12">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 class="text-white text-xl font-bold mb-4">Poputka</h3>
            <p class="text-slate-400 text-sm leading-relaxed">
              Удобный сервис для поиска попутчиков и совместных поездок по всей России.
            </p>
          </div>

          <div>
            <h4 class="text-white font-semibold mb-4">Быстрые ссылки</h4>
            <ul class="space-y-2 text-sm">
              <li><a href="#" class="text-slate-400 hover:text-white transition-colors">О нас</a></li>
              <li><a href="#" class="text-slate-400 hover:text-white transition-colors">Как это работает</a></li>
              <li><a href="#" class="text-slate-400 hover:text-white transition-colors">Безопасность</a></li>
              <li><a href="#" class="text-slate-400 hover:text-white transition-colors">Блог</a></li>
            </ul>
          </div>

          <div>
            <h4 class="text-white font-semibold mb-4">Поддержка</h4>
            <ul class="space-y-2 text-sm">
              <li><a href="#" class="text-slate-400 hover:text-white transition-colors">Помощь</a></li>
              <li><a href="#" class="text-slate-400 hover:text-white transition-colors">Контакты</a></li>
              <li><a href="#" class="text-slate-400 hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#" class="text-slate-400 hover:text-white transition-colors">Правила</a></li>
            </ul>
          </div>

          <div>
            <h4 class="text-white font-semibold mb-4">Контакты</h4>
            <div class="space-y-3 text-sm">
              <p class="text-slate-400">
                <span class="block font-medium text-slate-300">Email:</span>
                support@fellowtraveller.ru
              </p>
              <p class="text-slate-400">
                <span class="block font-medium text-slate-300">Телефон:</span>
                +7 (800) 123-45-67
              </p>
              <div class="flex gap-4 mt-4">
                <a href="#" class="text-slate-400 hover:text-white transition-colors">
                  <Icon name="mdi:vk" class="w-6 h-6" />
                </a>
                <a href="#" class="text-slate-400 hover:text-white transition-colors">
                  <Icon name="mdi:telegram" class="w-6 h-6" />
                </a>
                <a href="#" class="text-slate-400 hover:text-white transition-colors">
                  <Icon name="mdi:instagram" class="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div
          class="border-t border-slate-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-400">
          <p>&copy; 2025 FellowTraveller. Все права защищены.</p>
          <div class="flex gap-6 mt-4 md:mt-0">
            <a href="#" class="hover:text-white transition-colors">Политика конфиденциальности</a>
            <a href="#" class="hover:text-white transition-colors">Условия использования</a>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>



<style></style>