import { ref, watch } from 'vue'
import { saveTodos, loadTodos } from '../utils/storage.js'

/**
 * 生成唯一ID
 */
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2)
}

/**
 * 任务管理组合式函数
 */
export function useTodos() {
  // 每个实例都有独立的状态
  const todos = ref([])
  
  // 从本地存储加载任务
  const loadTodosFromStorage = () => {
    const storedTodos = loadTodos()
    todos.value = storedTodos
  }

  // 保存任务到本地存储
  const saveTodosToStorage = () => {
    saveTodos(todos.value)
  }

  // 监听 todos 变化，自动保存
  watch(
    todos,
    () => {
      saveTodosToStorage()
    },
    { deep: true }
  )

  // 添加任务
  const addTodo = (text, priority = 'D', urgency = 9) => {
    if (!text || !text.trim()) {
      return false
    }

    const newTodo = {
      id: generateId(),
      text: text.trim(),
      completed: false,
      priority: priority || 'D', // 重要性：A-D，默认D
      urgency: urgency || 9, // 紧急性：1-9，默认9（最低）
      createdAt: Date.now()
    }

    todos.value.push(newTodo)
    return true
  }

  // 切换任务完成状态
  const toggleTodo = (id) => {
    const todo = todos.value.find(t => t.id === id)
    if (todo) {
      todo.completed = !todo.completed
      return true
    }
    return false
  }

  // 更新任务内容
  const updateTodo = (id, text) => {
    if (!text || !text.trim()) {
      return false
    }

    const todo = todos.value.find(t => t.id === id)
    if (todo) {
      todo.text = text.trim()
      return true
    }
    return false
  }

  // 删除任务
  const deleteTodo = (id) => {
    const index = todos.value.findIndex(t => t.id === id)
    if (index !== -1) {
      todos.value.splice(index, 1)
      return true
    }
    return false
  }

  // 更新任务优先级和紧急性
  const updateTodoPriority = (id, priority, urgency) => {
    const todo = todos.value.find(t => t.id === id)
    if (todo) {
      if (priority !== undefined) {
        todo.priority = priority
      }
      if (urgency !== undefined) {
        todo.urgency = urgency
      }
      return true
    }
    return false
  }

  // 排序任务：先按重要性（A-D），再按紧急性（1-9）
  const sortTodos = () => {
    const priorityOrder = { 'A': 1, 'B': 2, 'C': 3, 'D': 4 }
    
    todos.value.sort((a, b) => {
      // 先按重要性排序（A优先）
      const priorityDiff = (priorityOrder[a.priority] || 4) - (priorityOrder[b.priority] || 4)
      if (priorityDiff !== 0) {
        return priorityDiff
      }
      // 重要性相同，按紧急性排序（1优先）
      return (a.urgency || 9) - (b.urgency || 9)
    })
  }

  return {
    todos,
    addTodo,
    toggleTodo,
    updateTodo,
    deleteTodo,
    updateTodoPriority,
    sortTodos,
    loadTodos: loadTodosFromStorage
  }
}

