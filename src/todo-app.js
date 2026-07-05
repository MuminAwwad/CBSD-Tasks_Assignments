import { LitElement, html, css } from 'lit';
import './todo-input.js';
import './todo-list.js';

export class TodoApp extends LitElement {
  static styles = css`
    :host {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
      width: 100%;
    }

    header {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      text-align: center;
      margin-bottom: 0.5rem;
    }

    .title {
      font-size: 2.25rem;
      font-weight: 800;
      letter-spacing: -0.025em;
      margin: 0;
      background: linear-gradient(135deg, #ffffff 40%, #a78bfa 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .subtitle {
      font-size: 0.875rem;
      color: #9ca3af;
      font-weight: 500;
    }

    /* Progress section */
    .progress-section {
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid rgba(255, 255, 255, 0.05);
      border-radius: 16px;
      padding: 1.25rem;
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .progress-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 0.875rem;
      font-weight: 600;
      color: #e5e7eb;
    }

    .progress-percent {
      color: #06b6d4;
    }

    .progress-bar-bg {
      background: rgba(255, 255, 255, 0.05);
      height: 8px;
      border-radius: 9999px;
      width: 100%;
      overflow: hidden;
    }

    .progress-bar-fill {
      background: linear-gradient(90deg, #8b5cf6, #06b6d4);
      height: 100%;
      border-radius: 9999px;
      transition: width 0.4s cubic-bezier(0.4, 0, 0.2, 1);
      width: 0%;
      box-shadow: 0 0 8px rgba(6, 182, 212, 0.4);
    }

    /* Filters & Controls bar */
    .controls-bar {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 1rem;
      padding: 1rem 1.25rem;
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid rgba(255, 255, 255, 0.05);
      border-radius: 16px;
      font-size: 0.875rem;
    }

    .tasks-left {
      color: #9ca3af;
      font-weight: 500;
    }

    .filter-buttons {
      display: flex;
      gap: 0.25rem;
      background: rgba(0, 0, 0, 0.2);
      padding: 0.25rem;
      border-radius: 10px;
      border: 1px solid rgba(255, 255, 255, 0.04);
    }

    .filter-btn {
      background: transparent;
      border: none;
      color: #9ca3af;
      padding: 0.35rem 0.85rem;
      border-radius: 8px;
      cursor: pointer;
      font-family: inherit;
      font-size: 0.85rem;
      font-weight: 600;
      transition: all 0.2s ease;
    }

    .filter-btn:hover {
      color: #f3f4f6;
    }

    .filter-btn.active {
      background: rgba(255, 255, 255, 0.08);
      color: #ffffff;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
    }

    .clear-btn {
      background: transparent;
      border: none;
      color: #ef4444;
      cursor: pointer;
      font-family: inherit;
      font-weight: 600;
      font-size: 0.85rem;
      transition: all 0.2s ease;
      padding: 0.35rem 0.5rem;
      border-radius: 8px;
    }

    .clear-btn:hover {
      color: #f87171;
      background: rgba(239, 68, 68, 0.08);
    }

    .clear-btn:focus-visible, .filter-btn:focus-visible {
      outline: 2px solid #06b6d4;
      outline-offset: 2px;
    }
  `;

  static properties = {
    todos: { type: Array },
    filter: { type: String }
  };

  constructor() {
    super();
    this.todos = this._loadTodos();
    this.filter = 'all';
  }

  _loadTodos() {
    try {
      const stored = localStorage.getItem('lit-todos');
      return stored ? JSON.parse(stored) : [
        { id: 1, text: 'Design custom Lit components', completed: true },
        { id: 2, text: 'Implement Shadow DOM encapsulation', completed: false },
        { id: 3, text: 'Compose UI with events flow', completed: false }
      ];
    } catch (e) {
      console.error('Failed to load todos from localStorage', e);
      return [];
    }
  }

  _saveTodos() {
    try {
      localStorage.setItem('lit-todos', JSON.stringify(this.todos));
    } catch (e) {
      console.error('Failed to save todos to localStorage', e);
    }
  }

  _handleAddTodo(e) {
    const { text } = e.detail;
    const newTodo = {
      id: Date.now(),
      text,
      completed: false
    };
    this.todos = [...this.todos, newTodo];
    this._saveTodos();
  }

  _handleToggleTodo(e) {
    const { id } = e.detail;
    this.todos = this.todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    this._saveTodos();
  }

  _handleDeleteTodo(e) {
    const { id } = e.detail;
    this.todos = this.todos.filter(todo => todo.id !== id);
    this._saveTodos();
  }

  _handleFilterChange(newFilter) {
    this.filter = newFilter;
  }

  _clearCompleted() {
    this.todos = this.todos.filter(todo => !todo.completed);
    this._saveTodos();
  }

  render() {
    const totalTasks = this.todos.length;
    const completedTasks = this.todos.filter(t => t.completed).length;
    const activeTasks = totalTasks - completedTasks;
    const progressPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
    const hasCompleted = completedTasks > 0;

    return html`
      <header>
        <h1 class="title">TaskFlow</h1>
        <p class="subtitle">Component-based TODO list built with Lit</p>
      </header>

      <todo-input @add-todo=${this._handleAddTodo}></todo-input>

      ${totalTasks > 0 ? html`
        <div class="progress-section">
          <div class="progress-header">
            <span>Progress Tracker</span>
            <span class="progress-percent">${progressPercent}% Completed</span>
          </div>
          <div class="progress-bar-bg" aria-hidden="true">
            <div class="progress-bar-fill" style="width: ${progressPercent}%"></div>
          </div>
        </div>
      ` : ''}

      <todo-list 
        .todos=${this.todos} 
        .filter=${this.filter}
        @toggle-todo=${this._handleToggleTodo}
        @delete-todo=${this._handleDeleteTodo}
      ></todo-list>

      ${totalTasks > 0 ? html`
        <div class="controls-bar">
          <span class="tasks-left">
            ${activeTasks} ${activeTasks === 1 ? 'task' : 'tasks'} remaining
          </span>
          
          <div class="filter-buttons" role="group" aria-label="Filter tasks">
            <button 
              class="filter-btn ${this.filter === 'all' ? 'active' : ''}" 
              @click=${() => this._handleFilterChange('all')}
              aria-current=${this.filter === 'all' ? 'page' : 'false'}
            >
              All
            </button>
            <button 
              class="filter-btn ${this.filter === 'active' ? 'active' : ''}" 
              @click=${() => this._handleFilterChange('active')}
              aria-current=${this.filter === 'active' ? 'page' : 'false'}
            >
              Active
            </button>
            <button 
              class="filter-btn ${this.filter === 'completed' ? 'active' : ''}" 
              @click=${() => this._handleFilterChange('completed')}
              aria-current=${this.filter === 'completed' ? 'page' : 'false'}
            >
              Completed
            </button>
          </div>

          ${hasCompleted ? html`
            <button class="clear-btn" @click=${this._clearCompleted}>
              Clear Completed
            </button>
          ` : html`<div style="width: 100px; display: none;"></div>`}
        </div>
      ` : ''}
    `;
  }
}

customElements.define('todo-app', TodoApp);
