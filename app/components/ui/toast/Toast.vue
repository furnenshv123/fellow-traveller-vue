<script setup lang="ts">
const props = defineProps<{
    type: 'success' | 'error' | 'info'
    message: string
}>()

const emit = defineEmits<{
    close: []
}>()

const icon = computed(() => {
    switch (props.type) {
        case 'success':
            return 'mdi:check-circle'
        case 'error':
            return 'mdi:alert-circle'
        case 'info':
            return 'mdi:information'
        default:
            return 'mdi:information'
    }
})

const colorClass = computed(() => {
    switch (props.type) {
        case 'success':
            return 'bg-green-50 border-green-200 text-green-800'
        case 'error':
            return 'bg-red-50 border-red-200 text-red-800'
        case 'info':
            return 'bg-blue-50 border-blue-200 text-blue-800'
        default:
            return 'bg-gray-50 border-gray-200 text-gray-800'
    }
})
</script>

<template>
    <div :class="['border rounded-lg p-4 flex items-center justify-between', colorClass]">
        <div class="flex items-center gap-3">
            <Icon :name="icon" class="w-6 h-6" />
            <p>{{ message }}</p>
        </div>
        <button @click="emit('close')" class="hover:opacity-70">
            <Icon name="mdi:close" class="w-5 h-5" />
        </button>
    </div>
</template>
