console.log("[v0] Script.js file loaded")

class TodoApp {
  constructor() {
    console.log("[v0] TodoApp constructor called")
    this.todos = JSON.parse(localStorage.getItem("todos")) || []
    this.currentFilter = "all"
    this.editingId = null

    this.initializeElements()
    this.bindEvents()
    this.render()
    console.log("[v0] TodoApp initialized successfully")
  }

  initializeElements() {
    console.log("[v0] Initializing elements")
    this.todoInput = document.getElementById("todoInput")
    this.addBtn = document.getElementById("addBtn")
    this.todoList = document.getElementById("todoList")
    this.emptyState = document.getElementById("emptyState")
    this.filterBtns = document.querySelectorAll(".filter-btn")
    this.totalTasks = document.getElementById("totalTasks")
    this.completedTasks = document.getElementById("completedTasks")

    console.log("[v0] Elements found:", {
      todoInput: !!this.todoInput,
      addBtn: !!this.addBtn,
      todoList: !!this.todoList,
      emptyState: !!this.emptyState,
      filterBtns: this.filterBtns.length,
      totalTasks: !!this.totalTasks,
      completedTasks: !!this.completedTasks,
    })

    if (!this.todoInput || !this.addBtn || !this.todoList) {
      console.error("[v0] Critical elements missing!")
      return false
    }
    return true
  }

  bindEvents() {
    console.log("[v0] Binding events")

    if (!this.addBtn || !this.todoInput) {
      console.error("[v0] Cannot bind events - elements not found")
      return
    }

    this.addBtn.addEventListener("click", () => {
      console.log("[v0] Add button clicked")
      this.addTodo()
    })

    this.todoInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        console.log("[v0] Enter key pressed")
        this.addTodo()
      }
    })

    this.filterBtns.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        this.setFilter(e.target.dataset.filter)
      })
    })

    console.log("[v0] Events bound successfully")
  }

  addTodo() {
    console.log("[v0] addTodo called")
    const text = this.todoInput.value.trim()
    console.log("[v0] Input text:", text)

    if (!text) {
      console.log("[v0] No text entered, returning")
      return
    }

    const todo = {
      id: Date.now(),
      text: text,
      completed: false,
      createdAt: new Date().toISOString(),
    }

    console.log("[v0] Creating todo:", todo)
    this.todos.unshift(todo)
    this.todoInput.value = ""
    this.saveTodos()
    this.render()
    console.log("[v0] Todo added successfully, total todos:", this.todos.length)
  }

  deleteTodo(id) {
    if (confirm("Are you sure you want to delete this task?")) {
      this.todos = this.todos.filter((todo) => todo.id !== id)
      this.saveTodos()
      this.render()
    }
  }

  toggleTodo(id) {
    const todo = this.todos.find((t) => t.id === id)
    if (todo) {
      todo.completed = !todo.completed
      this.saveTodos()
      this.render()
    }
  }

  startEdit(id) {
    this.editingId = id
    this.render()
  }

  saveEdit(id, newText) {
    const todo = this.todos.find((t) => t.id === id)
    if (todo && newText.trim()) {
      todo.text = newText.trim()
      this.editingId = null
      this.saveTodos()
      this.render()
    }
  }

  cancelEdit() {
    this.editingId = null
    this.render()
  }

  setFilter(filter) {
    this.currentFilter = filter
    this.filterBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.filter === filter)
    })
    this.render()
  }

  getFilteredTodos() {
    switch (this.currentFilter) {
      case "active":
        return this.todos.filter((todo) => !todo.completed)
      case "completed":
        return this.todos.filter((todo) => todo.completed)
      default:
        return this.todos
    }
  }

  saveTodos() {
    localStorage.setItem("todos", JSON.stringify(this.todos))
  }

  updateStats() {
    const total = this.todos.length
    const completed = this.todos.filter((todo) => todo.completed).length

    this.totalTasks.textContent = `${total} task${total !== 1 ? "s" : ""}`
    this.completedTasks.textContent = `${completed} completed`
  }

  render() {
    const filteredTodos = this.getFilteredTodos()

    if (filteredTodos.length === 0) {
      this.todoList.innerHTML = `
                <div class="empty-state">
                    <div style="font-size: 3rem; margin-bottom: 20px;">
                        ${this.currentFilter === "completed" ? "🎉" : this.currentFilter === "active" ? "⏳" : "📝"}
                    </div>
                    <h3>${this.getEmptyMessage()}</h3>
                    <p>${this.getEmptySubMessage()}</p>
                </div>
            `
    } else {
      this.todoList.innerHTML = filteredTodos.map((todo) => this.renderTodoItem(todo)).join("")
    }

    this.updateStats()
  }

  getEmptyMessage() {
    switch (this.currentFilter) {
      case "active":
        return "No active tasks"
      case "completed":
        return "No completed tasks"
      default:
        return "No tasks yet"
    }
  }

  getEmptySubMessage() {
    switch (this.currentFilter) {
      case "active":
        return "All tasks are completed! 🎉"
      case "completed":
        return "Complete some tasks to see them here"
      default:
        return "Add a task above to get started!"
    }
  }

  renderTodoItem(todo) {
    const isEditing = this.editingId === todo.id

    return `
            <div class="todo-item ${todo.completed ? "completed" : ""}">
                <input type="checkbox" class="todo-checkbox"
                       ${todo.completed ? "checked" : ""}
                       onchange="app.toggleTodo(${todo.id})">

                ${
                  isEditing
                    ? `
                    <input type="text" class="todo-text editing"
                           value="${todo.text}"
                           id="edit-${todo.id}"
                           onkeypress="if(event.key==='Enter') app.saveEdit(${todo.id}, this.value)"
                           onblur="app.saveEdit(${todo.id}, this.value)"
                           maxlength="200">
                `
                    : `
                    <span class="todo-text">${todo.text}</span>
                `
                }

                <div class="todo-actions">
                    ${
                      isEditing
                        ? `
                        <button class="action-btn save-btn" onclick="app.saveEdit(${todo.id}, document.getElementById('edit-${todo.id}').value)">
                            Save
                        </button>
                        <button class="action-btn cancel-btn" onclick="app.cancelEdit()">
                            Cancel
                        </button>
                    `
                        : `
                        <button class="action-btn edit-btn" onclick="app.startEdit(${todo.id})">
                            Edit
                        </button>
                        <button class="action-btn delete-btn" onclick="app.deleteTodo(${todo.id})">
                            Delete
                        </button>
                    `
                    }
                </div>
            </div>
        `
  }
}

console.log("[v0] About to set up DOMContentLoaded listener")

// Initialize the app
document.addEventListener("DOMContentLoaded", () => {
  console.log("[v0] DOM loaded, initializing TodoApp")
  try {
    window.app = new TodoApp()
    console.log("[v0] TodoApp created successfully")
  } catch (error) {
    console.error("[v0] Error creating TodoApp:", error)
  }
})

if (document.readyState === "loading") {
  console.log("[v0] DOM still loading, waiting for DOMContentLoaded")
} else {
  console.log("[v0] DOM already loaded, initializing immediately")
  try {
    window.app = new TodoApp()
    console.log("[v0] TodoApp created immediately")
  } catch (error) {
    console.error("[v0] Error creating TodoApp immediately:", error)
  }
}
