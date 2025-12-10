<template>
  <div
    class="group flex items-center gap-3 p-3 sm:p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-200 border border-gray-100 touch-manipulation"
  >
    <input
      type="checkbox"
      :checked="todo.completed"
      @change="$emit('toggle-todo', todo.id)"
      class="w-5 h-5 text-indigo-500 rounded focus:ring-2 focus:ring-indigo-500 cursor-pointer"
    />
    
    <div class="flex-1 min-w-0">
      <input
        v-if="isEditing"
        v-model="editText"
        @blur="handleBlur"
        @keydown.enter="handleSave"
        @keydown.esc="handleCancel"
        maxlength="500"
        class="w-full px-2 py-1 border-2 border-indigo-500 rounded focus:outline-none text-gray-800"
        ref="editInput"
      />
      <div v-else class="flex items-center gap-2 flex-wrap">
        <span
          @dblclick="handleEdit"
          :class="[
            'text-gray-800 cursor-pointer select-none',
            todo.completed ? 'line-through text-gray-400' : ''
          ]"
        >
          {{ todo.text }}
        </span>
        <div class="flex items-center gap-2 text-xs">
          <span
            :class="[
              'px-2 py-0.5 rounded font-semibold',
              getPriorityClass(todo.priority)
            ]"
            :title="`重要性: ${todo.priority}`"
          >
            {{ todo.priority || 'D' }}
          </span>
          <span
            class="px-2 py-0.5 rounded bg-gray-200 text-gray-700 font-semibold"
            :title="`紧急性: ${todo.urgency || 9}`"
          >
            {{ todo.urgency || 9 }}
          </span>
        </div>
      </div>
    </div>
    
    <div v-if="!isEditing" class="flex items-center gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
      <select
        :value="todo.priority || 'D'"
        @change="handlePriorityChange"
        class="px-2 py-1 text-xs border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-indigo-500 text-gray-800 bg-white"
        title="重要性"
      >
        <option value="A">A</option>
        <option value="B">B</option>
        <option value="C">C</option>
        <option value="D">D</option>
      </select>
      
      <select
        :value="todo.urgency || 9"
        @change="handleUrgencyChange"
        class="px-2 py-1 text-xs border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-indigo-500 text-gray-800 bg-white"
        title="紧急性"
      >
        <option :value="1">1</option>
        <option :value="2">2</option>
        <option :value="3">3</option>
        <option :value="4">4</option>
        <option :value="5">5</option>
        <option :value="6">6</option>
        <option :value="7">7</option>
        <option :value="8">8</option>
        <option :value="9">9</option>
      </select>
    </div>
    
    <button
      @click="$emit('delete-todo', todo.id)"
      class="opacity-100 sm:opacity-0 sm:group-hover:opacity-100 px-3 py-1 text-red-500 hover:bg-red-50 rounded transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 active:scale-95 touch-manipulation"
      title="删除任务"
    >
      删除
    </button>
  </div>
</template>

<script setup>
import { ref, nextTick } from 'vue'

const props = defineProps({
  todo: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['toggle-todo', 'update-todo', 'delete-todo', 'update-priority'])

const isEditing = ref(false)
const editText = ref('')
const editInput = ref(null)
let blurTimeout = null

const handleEdit = () => {
  if (props.todo.completed) {
    return // 已完成的任务不允许编辑
  }
  
  isEditing.value = true
  editText.value = props.todo.text
  
  nextTick(() => {
    if (editInput.value) {
      editInput.value.focus()
      editInput.value.select()
    }
  })
}

const handleBlur = (event) => {
  // 延迟处理，检查焦点是否移动到删除按钮
  blurTimeout = setTimeout(() => {
    // 检查焦点是否在删除按钮上
    const deleteButton = event.relatedTarget?.closest('button[title="删除任务"]')
    if (!deleteButton) {
      handleSave()
    }
  }, 150)
}

const handleSave = () => {
  if (blurTimeout) {
    clearTimeout(blurTimeout)
    blurTimeout = null
  }
  
  const trimmedText = editText.value.trim()
  if (trimmedText && trimmedText !== props.todo.text) {
    if (trimmedText.length > 500) {
      alert('任务内容不能超过500个字符')
      return
    }
    emit('update-todo', props.todo.id, trimmedText)
  }
  isEditing.value = false
}

const handleCancel = () => {
  if (blurTimeout) {
    clearTimeout(blurTimeout)
    blurTimeout = null
  }
  editText.value = props.todo.text
  isEditing.value = false
}

const getPriorityClass = (priority) => {
  const classes = {
    'A': 'bg-red-100 text-red-700',
    'B': 'bg-orange-100 text-orange-700',
    'C': 'bg-yellow-100 text-yellow-700',
    'D': 'bg-gray-100 text-gray-700'
  }
  return classes[priority] || classes['D']
}

const handlePriorityChange = (event) => {
  emit('update-priority', props.todo.id, event.target.value, props.todo.urgency)
}

const handleUrgencyChange = (event) => {
  emit('update-priority', props.todo.id, props.todo.priority, parseInt(event.target.value))
}
</script>

