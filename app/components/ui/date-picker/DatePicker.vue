<script setup lang="ts">
import type { DateValue } from "@internationalized/date"
import {
  DateFormatter,
  getLocalTimeZone,
  parseDate,
} from "@internationalized/date"
import { CalendarIcon } from "lucide-vue-next"

import { computed, type HTMLAttributes } from "vue"
import { cn } from "@/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

const props = defineProps<{
  modelValue?: Date | null
  class?: HTMLAttributes['class']

}>()

const emit = defineEmits<{
  'update:modelValue': [value: Date | null]

}>()

const df = new DateFormatter("ru-RU", {
  dateStyle: "long",
})

// Internal DateValue for Calendar component
const internalValue = ref<DateValue>()

// Convert between Date and DateValue
const value = computed({
  get: () => {
    if (props.modelValue) {
      const date = props.modelValue
      const year = date.getFullYear()
      const month = String(date.getMonth() + 1).padStart(2, '0')
      const day = String(date.getDate()).padStart(2, '0')
      internalValue.value = parseDate(`${year}-${month}-${day}`)
      return internalValue.value
    }
    return undefined
  },
  set: (newValue: DateValue | undefined) => {
    if (newValue) {
      const jsDate = newValue.toDate(getLocalTimeZone())
      emit('update:modelValue', jsDate)
    } else {
      emit('update:modelValue', null)
    }
  }
})
</script>

<template>
  <Popover>
    <PopoverTrigger as-child>
      <UiButton size="lg" variant="outline" :class="cn(
        'w-[280px] justify-start text-left font-normal bg-background',
        !props.class && 'text-on-white',
        props.class,
      )">
        <CalendarIcon class="mr-2 h-4 w-4 text-current" />
        <span>
          {{ props.modelValue ? df.format(props.modelValue) : "Выбрать дату" }}
        </span>
      </UiButton>
    </PopoverTrigger>
    <PopoverContent class="w-auto p-0">
      <Calendar v-model="value" initial-focus />
    </PopoverContent>
  </Popover>
</template>