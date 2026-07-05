import { LitElement, html, css } from 'lit';

export class TodoInput extends LitElement {
  static styles = css`
    :host {
      display: block;
    }

    .input-form {
      width: 100%;
    }

    .input-group {
      display: flex;
      align-items: center;
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 16px;
      padding: 4px;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
    }

    .input-group:focus-within {
      border-color: rgba(139, 92, 246, 0.5);
      background: rgba(255, 255, 255, 0.05);
      box-shadow: 
        0 0 20px rgba(139, 92, 246, 0.15),
        0 4px 15px rgba(0, 0, 0, 0.2);
    }

    input {
      flex: 1;
      background: transparent;
      border: none;
      outline: none;
      color: #f3f4f6;
      font-family: inherit;
      font-size: 1rem;       /* Prevents iOS zoom */
      padding: 0.75rem 1rem;
      min-height: 48px;      /* Tap target standard */
      width: 100%;
    }

    input::placeholder {
      color: #6b7280;
      font-weight: 500;
    }

    button {
      background: #8b5cf6;
      border: none;
      color: #ffffff;
      width: 42px;
      height: 42px;
      border-radius: 12px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
      margin-right: 4px;
      box-shadow: 0 4px 12px rgba(139, 92, 246, 0.3);
    }

    button:hover {
      background: #7c3aed;
      transform: scale(1.05);
      box-shadow: 0 4px 15px rgba(139, 92, 246, 0.5);
    }

    button:active {
      transform: scale(0.98);
    }

    button:focus-visible {
      outline: 2px solid #06b6d4;
      outline-offset: 2px;
    }

    .plus-icon {
      width: 20px;
      height: 20px;
      fill: none;
      stroke: currentColor;
      stroke-width: 2.5px;
      stroke-linecap: round;
      stroke-linejoin: round;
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
  `;

  _onSubmit(e) {
    e.preventDefault();
    const input = this.shadowRoot.querySelector('#new-todo-input');
    const text = input.value.trim();
    if (text) {
      this.dispatchEvent(new CustomEvent('add-todo', {
        detail: { text },
        bubbles: true,
        composed: true
      }));
      input.value = '';
    }
  }

  render() {
    return html`
      <form class="input-form" @submit=${this._onSubmit}>
        <div class="input-group">
          <label for="new-todo-input" class="visually-hidden">Add a new task</label>
          <input 
            type="text" 
            id="new-todo-input" 
            placeholder="What needs to be done?" 
            required
            autocomplete="off"
            enterkeyhint="done"
          >
          <button type="submit" aria-label="Add task">
            <svg class="plus-icon" viewBox="0 0 24 24">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
          </button>
        </div>
      </form>
    `;
  }
}

customElements.define('todo-input', TodoInput);
