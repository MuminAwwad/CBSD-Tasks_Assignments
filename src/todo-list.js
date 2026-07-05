import { LitElement, html, css } from 'lit';
import './todo-item.js';

export class TodoList extends LitElement {
  static styles = css`
    :host {
      display: block;
    }

    .todo-list-container {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 3rem 1rem;
      text-align: center;
      color: #6b7280;
      animation: scaleUp 0.3s ease;
    }

    .empty-icon {
      width: 48px;
      height: 48px;
      margin-bottom: 1rem;
      color: rgba(139, 92, 246, 0.4);
      stroke-width: 1.5px;
    }

    .empty-title {
      font-size: 1.1rem;
      font-weight: 600;
      color: #9ca3af;
      margin-bottom: 0.25rem;
    }

    .empty-desc {
      font-size: 0.875rem;
    }
  `;

  static properties = {
    todos: { type: Array },
    filter: { type: String },
  };

  constructor() {
    super();
    this.todos = [];
    this.filter = 'all';
  }

  _getFilteredTodos() {
    switch (this.filter) {
      case 'active':
        return this.todos.filter(t => !t.completed);
      case 'completed':
        return this.todos.filter(t => t.completed);
      default:
        return this.todos;
    }
  }

  render() {
    const filtered = this._getFilteredTodos();

    if (filtered.length === 0) {
      return html`
        <div class="empty-state">
          <svg class="empty-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap: "round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path>
          </svg>
          <div class="empty-title">All caught up!</div>
          <p class="empty-desc">
            ${this.filter === 'all' 
              ? 'No tasks for today. Add a task to get started.' 
              : this.filter === 'active' 
                ? 'No active tasks found.' 
                : 'No completed tasks yet.'}
          </p>
        </div>
      `;
    }

    return html`
      <div class="todo-list-container">
        ${filtered.map(todo => html`
          <todo-item 
            .todo=${todo}
          ></todo-item>
        `)}
      </div>
    `;
  }
}

customElements.define('todo-list', TodoList);
