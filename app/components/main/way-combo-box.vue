<script setup lang="ts">
import { ref } from 'vue'
import type { Point } from '~/types/points';


const props = defineProps<{
  placeholder?: string
  icon?: string
  modelValue?: Point | null
}>()

const emit = defineEmits<{
  'update:modelValue': [value: Point | null]
}>()
const pointStore = useMyPointsStore()
const isLoadingStore = useIsLoadingStorePoints()
const searchQuery = ref('')
const value = ref<Point | undefined>(props.modelValue || undefined)

watch(value, (newValue) => {
  emit('update:modelValue', newValue || null)
})


const searchPoints = async (query: string) => {
  searchQuery.value = query


  if (query.length >= 1) {

    await pointStore.searchPoints(query)
  }
}
</script>

<template>
  <UiCombobox v-model="value" by="value">
    <UiComboboxAnchor>
      <div class="relative w-full max-w-sm items-center">
        <UiComboboxInput class="pl-9" @update:model-value="searchPoints" :display-value="(val) => val?.name ?? ''"
          :placeholder="placeholder || 'Выбрать точку'" />
        <span class="absolute start-0 inset-y-0 flex items-center justify-center px-3">
          <Icon :name="icon || 'mdi:map-marker'" class="w-4 h-4 text-on-white" />
        </span>
      </div>
    </UiComboboxAnchor>
    <UiComboboxList>
      <UiSpinner class="place-self-center h-full w-10 py-4" v-if="isLoadingStore.isLoading" />
      <UiComboboxEmpty v-else>
        Не найдено
      </UiComboboxEmpty>
      <UiComboboxGroup>
        <UiComboboxItem v-for="point in pointStore.points" :key="point.id" :value="point">
          {{ point.name }}

        </UiComboboxItem>
      </UiComboboxGroup>
    </UiComboboxList>
  </UiCombobox>
</template>