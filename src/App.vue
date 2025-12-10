<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-4 sm:py-8 px-4">
    <div class="max-w-2xl mx-auto">
      <header class="text-center mb-6 sm:mb-8">
        <h1 class="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">待办事项</h1>
        <p class="text-sm sm:text-base text-gray-600">简洁美观的任务管理工具</p>
      </header>
      
      <TodoForm @add-todo="handleAddTodo" />
      <TodoList 
        :todos="todos" 
        @toggle-todo="handleToggleTodo"
        @update-todo="handleUpdateTodo"
        @delete-todo="handleDeleteTodo"
        @update-priority="handleUpdatePriority"
        @sort="handleSort"
      />
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import TodoForm from './components/TodoForm.vue'
import TodoList from './components/TodoList.vue'
import { useTodos } from './composables/useTodos'

const { todos, addTodo, toggleTodo, updateTodo, deleteTodo, updateTodoPriority, sortTodos, loadTodos } = useTodos()

onMounted(() => {
  loadTodos()
})

const handleAddTodo = (text, priority, urgency) => {
  addTodo(text, priority, urgency)
}

const handleToggleTodo = (id) => {
  toggleTodo(id)
}

const handleUpdateTodo = (id, text) => {
  updateTodo(id, text)
}

const handleDeleteTodo = (id) => {
  deleteTodo(id)
}

const handleUpdatePriority = (id, priority, urgency) => {
  updateTodoPriority(id, priority, urgency)
}

const handleSort = () => {
  sortTodos()
}
</script>

