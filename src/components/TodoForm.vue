<template>
  <div class="mb-6">
    <form @submit.prevent="handleSubmit" class="space-y-3">
      <div class="flex flex-col sm:flex-row gap-2">
        <input
          v-model="inputText"
          type="text"
          placeholder="添加新任务..."
          maxlength="500"
          class="flex-1 px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-indigo-500 focus:outline-none transition-colors text-gray-800 placeholder-gray-400 text-base"
          @keydown.esc="handleCancel"
          autocomplete="off"
        />
        <button
          type="submit"
          :disabled="!canSubmit"
          class="px-6 py-3 bg-indigo-500 text-white rounded-lg font-medium hover:bg-indigo-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 active:scale-95 touch-manipulation"
        >
          添加
        </button>
      </div>
      
      <div class="flex flex-wrap gap-3 text-sm">
        <div class="flex items-center gap-2">
          <label class="text-gray-600 font-medium">重要性:</label>
          <select
            v-model="selectedPriority"
            class="px-3 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-800"
          >
            <option value="A">A (最高)</option>
            <option value="B">B (高)</option>
            <option value="C">C (中)</option>
            <option value="D">D (低)</option>
          </select>
        </div>
        
        <div class="flex items-center gap-2">
          <label class="text-gray-600 font-medium">紧急性:</label>
          <select
            v-model="selectedUrgency"
            class="px-3 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-800"
          >
            <option :value="1">1 (最紧急)</option>
            <option :value="2">2</option>
            <option :value="3">3</option>
            <option :value="4">4</option>
            <option :value="5">5</option>
            <option :value="6">6</option>
            <option :value="7">7</option>
            <option :value="8">8</option>
            <option :value="9">9 (最低)</option>
          </select>
        </div>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const emit = defineEmits(['add-todo'])

const inputText = ref('')
const selectedPriority = ref('D')
const selectedUrgency = ref(9)

const canSubmit = computed(() => {
  return inputText.value.trim().length > 0
})

const handleSubmit = () => {
  if (canSubmit.value) {
    emit('add-todo', inputText.value, selectedPriority.value, selectedUrgency.value)
    inputText.value = ''
    // 重置为默认值
    selectedPriority.value = 'D'
    selectedUrgency.value = 9
  }
}

const handleCancel = () => {
  inputText.value = ''
}
</script>

