import { LitElement, html, css } from 'lit';

export class TodoItem extends LitElement {
  static styles = css`
    :host {
      display: block;
      animation: slideDown var(--transition-normal, 0.25s) ease;
    }

    .todo-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 1rem 1.25rem;
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.05);
      border-radius: 12px;
      transition: all 0.2s ease;
      gap: 1rem;
    }

    .todo-item:hover {
      background: rgba(255, 255, 255, 0.05);
      border-color: rgba(139, 92, 246, 0.2);
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    }

    .todo-item.completed {
      background: rgba(255, 255, 255, 0.01);
      border-color: rgba(255, 255, 255, 0.02);
    }

    /* Content Area */
    .content-area {
      display: flex;
      align-items: center;
      gap: 0.85rem;
      flex: 1;
      min-width: 0; /* Prevents overflow */
    }

    /* Custom Checkbox Design */
    .checkbox-wrapper {
      position: relative;
      display: flex;
      align-items: center;
      cursor: pointer;
    }

    .visually-hidden {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: 0;
    }

    .custom-checkbox {
      width: 22px;
      height: 22px;
      border: 2px solid rgba(255, 255, 255, 0.3);
      border-radius: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s ease;
      background: transparent;
    }

    .checkbox-wrapper:hover .custom-checkbox {
      border-color: #8b5cf6;
      box-shadow: 0 0 8px rgba(139, 92, 246, 0.3);
    }

    input:checked + .custom-checkbox {
      background: #8b5cf6;
      border-color: #8b5cf6;
      box-shadow: 0 0 10px rgba(139, 92, 246, 0.4);
    }

    input:focus-visible + .custom-checkbox {
      outline: 2px solid #06b6d4;
      outline-offset: 2px;
    }

    .checkmark {
      width: 12px;
      height: 12px;
      fill: none;
      stroke: #fff;
      stroke-width: 3px;
      stroke-linecap: round;
      stroke-linejoin: round;
      transform: scale(0);
      transition: transform 0.15s cubic-bezier(0.12, 0.4, 0.29, 1.46);
    }

    input:checked + .custom-checkbox .checkmark {
      transform: scale(1);
    }

    /* Todo Text */
    .todo-text {
      color: #f3f4f6;
      font-size: 1rem;
      font-weight: 500;
      transition: all 0.25s ease;
      word-break: break-word;
      user-select: none;
    }

    .completed .todo-text {
      color: #6b7280;
      text-decoration: line-through;
    }

    /* Delete Button */
    .delete-btn {
      background: transparent;
      border: none;
      color: #9ca3af;
      padding: 0.5rem;
      border-radius: 8px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s ease;
      min-width: 36px;
      min-height: 36px;
    }

    .delete-btn:hover {
      color: #ef4444;
      background: rgba(239, 68, 68, 0.1);
      box-shadow: 0 0 8px rgba(239, 68, 68, 0.15);
    }

    .delete-btn:focus-visible {
      outline: 2px solid #ef4444;
      outline-offset: 2px;
    }

    .delete-icon {
      width: 18px;
      height: 18px;
      fill: none;
      stroke: currentColor;
      stroke-width: 2px;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
  `;

  static properties = {
    todo: { type: Object },
  };

  constructor() {
    super();
    this.todo = { id: 0, text: '', completed: false };
  }

  _toggleCompleted() {
    this.dispatchEvent(new CustomEvent('toggle-todo', {
      detail: { id: this.todo.id },
      bubbles: true,
      composed: true
    }));
  }

  _deleteSelf() {
    this.dispatchEvent(new CustomEvent('delete-todo', {
      detail: { id: this.todo.id },
      bubbles: true,
      composed: true
    }));
  }

  render() {
    return html`
      <div class="todo-item ${this.todo.completed ? 'completed' : ''}">
        <div class="content-area">
          <label class="checkbox-wrapper">
            <input 
              type="checkbox" 
              class="visually-hidden" 
              .checked=${this.todo.completed} 
              @change=${this._toggleCompleted}
              aria-label="Mark task '${this.todo.text}' as completed"
            >
            <div class="custom-checkbox">
              <svg class="checkmark" viewBox="0 0 12 12">
                <polyline points="2 6 5 9 10 3"></polyline>
              </svg>
            </div>
          </label>
          <span class="todo-text">${this.todo.text}</span>
        </div>
        <button 
          class="delete-btn" 
          @click=${this._deleteSelf} 
          aria-label="Delete task '${this.todo.text}'"
        >
          <svg class="delete-icon" viewBox="0 0 24 24">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            <line x1="10" y1="11" x2="10" y2="17"></line>
            <line x1="14" y1="11" x2="14" y2="17"></line>
          </svg>
        </button>
      </div>
    `;
  }
}

customElements.define('todo-item', TodoItem);
