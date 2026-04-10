<script lang="ts" setup>
import type { Point } from '~/types/points';

const fromPoint = ref<Point | null>(null)
const toPoint = ref<Point | null>(null)
const date = ref<Date | null>(null)
const time = ref<string>('')
const price = ref<number>(0)
const available_places = ref<number>(1)

const driverStore = useMyRideDriverStore()

console.log('driverStore:', driverStore)
console.log('createRide method:', driverStore.createRide)

const showError = ref(false)

const isValidTime = computed(() => {
  const timeRegex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/
  return timeRegex.test(time.value)
})

const isFormValid = computed(() => {
  return fromPoint.value &&
    toPoint.value &&
    date.value &&
    time.value &&
    isValidTime.value &&
    price.value &&
    fromPoint.value.id !== toPoint.value.id
})

const errorMessage = computed(() => {
  if (!showError.value) return null

  if (!fromPoint.value) return 'Выберите пункт отправления'
  if (!toPoint.value) return 'Выберите пункт назначения'
  if (fromPoint.value.id === toPoint.value.id) {
    return 'Пункты отправления и назначения не могут совпадать'
  }
  if (!date.value) return 'Выберите дату'
  if (!time.value) return 'Введите время'
  if (!isValidTime.value) return 'Время должно быть в формате ЧЧ:ММ (например, 14:30)'
  if (!price.value) return 'Укажите цену'

  return null
})
function formatDateToYYYYMMDD(date: Date): string {
  const year = date.getFullYear();
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const day = date.getDate().toString().padStart(2, '0');

  return `${year}-${month}-${day}`;
}
watch([fromPoint, toPoint, date, time, price], () => {
  showError.value = false
})

const createRideClick = () => {
  if (!isFormValid.value) {
    showError.value = true
    return
  }

  showError.value = false
  driverStore.createRide({
    to_point_id: toPoint.value!.id,
    from_point_id: fromPoint.value!.id,
    date: formatDateToYYYYMMDD(date.value!),
    time: time.value!,
    price: price.value,
    available_places: available_places.value
  })
  console.log('Creating ride:', {
    fromPoint: fromPoint.value,
    toPoint: toPoint.value,
    date: date.value,
    time: time.value,
    price: price.value
  })
}
</script>

<template>
  <div class="bg-primary-muted border-4 border-primary rounded-md p-10 max-w-[500px] max-h-[600px]">
    <p class="text-xl font-semibold mb-6">Создать новую поездку</p>

    <div v-if="errorMessage" class="bg-destructive/10 border border-destructive text-destructive rounded-md p-3 mb-4">
      <p class="text-sm">{{ errorMessage }}</p>
    </div>

    <div class="flex flex-col gap-4">
      <div>
        <main-way-combo-box v-model="fromPoint" placeholder="Откуда" />
      </div>

      <div>
        <main-way-combo-box v-model="toPoint" placeholder="Куда" />
      </div>


      <UiDatePicker v-model="date" />

      <div>
        <UiLabel class="text-on-white">Время отправления</UiLabel>
        <UiInput v-model="time" placeholder="14:30" type="text" maxlength="5"
          :class="{ 'border-destructive': showError && !isValidTime && time }" />
        <p class="text-xs text-muted-foreground mt-1">Формат: ЧЧ:ММ (например, 09:30 или 18:45)</p>
      </div>

      <UiNumberField v-model="price">
        <UiLabel class="text-on-white">Цена</UiLabel>
        <UiNumberFieldContent>
          <UiNumberFieldDecrement class="text-on-white" />
          <UiNumberFieldInput class="text-on-white" />
          <UiNumberFieldIncrement class="text-on-white" />
        </UiNumberFieldContent>
      </UiNumberField>

      <UiNumberField v-model="available_places" :min="1">
        <UiLabel class="text-on-white">Мест</UiLabel>
        <UiNumberFieldContent>
          <UiNumberFieldDecrement class="text-on-white" />
          <UiNumberFieldInput class="text-on-white" />
          <UiNumberFieldIncrement class="text-on-white" />
        </UiNumberFieldContent>
      </UiNumberField>
      <UiButton @click="createRideClick" :disabled="showError && !isFormValid">
        Создать поездку
      </UiButton>
    </div>
  </div>
</template>



<style></style>