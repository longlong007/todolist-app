<template>
  <div class="space-y-3">
    <div v-if="todos.length > 0" class="flex justify-end mb-2">
      <button
        @click="handleSort"
        class="px-4 py-2 bg-indigo-500 text-white rounded-lg text-sm font-medium hover:bg-indigo-600 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 active:scale-95 touch-manipulation flex items-center gap-2"
        title="按重要性(A-D)和紧急性(1-9)排序"
      >
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
        </svg>
        排序
      </button>
    </div>
    
    <TransitionGroup
      v-if="todos.length > 0"
      name="list"
      tag="div"
      class="space-y-3"
    >
      <TodoItem
        v-for="todo in todos"
        :key="todo.id"
        :todo="todo"
        @toggle-todo="handleToggleTodo"
        @update-todo="handleUpdateTodo"
        @delete-todo="handleDeleteTodo"
        @update-priority="handleUpdatePriority"
      />
    </TransitionGroup>
    
    <div
      v-else
      class="text-center py-12 text-gray-400"
    >
      <svg
        class="mx-auto h-12 w-12 text-gray-300 mb-4"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        />
      </svg>
      <p class="text-lg">还没有任务</p>
      <p class="text-sm mt-1">添加你的第一个任务吧！</p>
    </div>
  </div>
</template>

<script setup>
import TodoItem from './TodoItem.vue'

const props = defineProps({
  todos: {
    type: Array,
    required: true
  }
})

const emit = defineEmits(['toggle-todo', 'update-todo', 'delete-todo', 'update-priority', 'sort'])

const handleToggleTodo = (id) => {
  emit('toggle-todo', id)
}

const handleUpdateTodo = (id, text) => {
  emit('update-todo', id, text)
}

const handleDeleteTodo = (id) => {
  emit('delete-todo', id)
}

const handleUpdatePriority = (id, priority, urgency) => {
  emit('update-priority', id, priority, urgency)
}

const handleSort = () => {
  emit('sort')
}
</script>

<style scoped>
.list-enter-active,
.list-leave-active {
  transition: all 0.3s ease;
}

.list-enter-from {
  opacity: 0;
  transform: translateY(-10px);
}

.list-leave-to {
  opacity: 0;
  transform: translateX(30px);
}

.list-move {
  transition: transform 0.3s ease;
}
</style>

