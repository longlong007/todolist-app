const STORAGE_KEY = 'todolist-app-todos'

/**
 * 保存任务列表到 localStorage
 * @param {Array} todos - 任务列表
 */
export function saveTodos(todos) {
  try {
    const data = JSON.stringify(todos)
    localStorage.setItem(STORAGE_KEY, data)
    return true
  } catch (error) {
    if (error.name === 'QuotaExceededError') {
      console.error('存储空间不足，无法保存任务列表。请删除一些任务后重试。')
      alert('存储空间不足，无法保存任务列表。请删除一些任务后重试。')
    } else {
      console.error('保存任务列表失败:', error)
    }
    return false
  }
}

/**
 * 从 localStorage 读取任务列表
 * @returns {Array} 任务列表
 */
export function loadTodos() {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    if (!data) {
      return []
    }
    
    const todos = JSON.parse(data)
    
    // 数据验证
    if (!Array.isArray(todos)) {
      console.warn('存储的数据格式不正确，返回空数组')
      return []
    }
    
    // 验证每个任务项的结构，并为旧数据添加默认值
    return todos.map(todo => {
      // 确保基本字段存在
      if (!todo || typeof todo !== 'object' || 
          typeof todo.id !== 'string' ||
          typeof todo.text !== 'string' ||
          typeof todo.completed !== 'boolean') {
        return null
      }
      
      // 为新字段添加默认值（兼容旧数据）
      return {
        ...todo,
        priority: todo.priority || 'D',
        urgency: todo.urgency !== undefined ? todo.urgency : 9
      }
    }).filter(todo => todo !== null)
  } catch (error) {
    console.error('读取任务列表失败:', error)
    return []
  }
}

