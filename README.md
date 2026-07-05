# TaskFlow - Component-Based TODO List with Lit

A modern, responsive, and premium TODO list application built using **Lit** to demonstrate fundamental component-based software engineering principles.

---

## 🏗️ Component Architecture

The application is structured as a hierarchical tree of custom elements:

```
<todo-app>             (Root Orchestrator / State Container)
  ├── <todo-input>     (Task Input Form)
  └── <todo-list>      (Task List Renderer)
        └── <todo-item> (Individual Task Card)
```

- **`todo-app`**: The container element. It initializes and owns the application state (`todos`, `filter`), orchestrates the business logic, handles `localStorage` synchronization, and listens to event-based state changes bubbling from child components.
- **`todo-input`**: A specialized form element that provides a text field and submit button. It validates input text and fires a custom event to notify the parent of a new task.
- **`todo-list`**: A purely structural element. It filters the todo items based on the active selection and maps them into individual custom elements.
- **`todo-item`**: A highly interactive representation of a single task. It handles click interactions (complete, delete) and delegates state-modification actions back up to the parent using standard custom DOM events.

---

## 🧩 Software Engineering Principles Demonstrated

This project showcases the five core pillars of Component-Based Software Engineering (CBSE):

### 1. Modularity
The codebase is structured into self-contained, independent modules (`todo-input.js`, `todo-item.js`, `todo-list.js`, `todo-app.js`). Each component is written in its own file, importing only what it needs, allowing features to be updated, refactored, or replaced in isolation.

### 2. Reusability
The `<todo-item>` and `<todo-input>` components are highly reusable. For example, `<todo-item>` accepts a standard `todo` object property:
```javascript
static properties = {
  todo: { type: Object },
};
```
It displays the task and emits generic actions, meaning it could be reused without modifications in any other application that needs to render or interact with a single task (such as a kanban board, subtask list, or shopping list).

### 3. Encapsulation
Each component styles itself internally using Lit's Shadow DOM:
```javascript
static styles = css`
  /* CSS rules here are scoped solely to this component */
`;
```
This isolates the component's internal markup and styles from the rest of the application. Global styles cannot leak into the component, and the component's custom checkbox, inputs, and layout styles cannot interfere with external page styling, protecting the integrity of the design.

### 4. Composition
Complex interfaces are constructed by nesting simple, single-purpose components. The `<todo-app>` component composes `<todo-input>` and `<todo-list>`, which in turn composes multiple `<todo-item>` components. This build-up of small building blocks makes the codebase highly scalable and easier to reason about.

### 5. Separation of Concerns
Each element has a distinct, singular responsibility:
* `<todo-input>` is concerned *only* with capturing, validating, and submitting user text. It does not know *how* tasks are stored or deleted.
* `<todo-item>` is concerned *only* with displaying a task's visual status and catching click events.
* `<todo-list>` is concerned *only* with filtering and arranging task components.
* `<todo-app>` acts as the central data owner (Single Source of Truth), handling state mutations and storage.
Communication flows cleanly: **"Data Down (via Properties), Events Up (via Custom DOM Events)."**

---

## ⚡ How to Run Locally

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (version 18+ recommended).

### Steps
1. **Install Dependencies**:
   ```bash
   npm install
   ```
2. **Start Development Server**:
   ```bash
   npm run dev
   ```
   *This starts the local Vite development server (usually at `http://localhost:3000`) and automatically opens the application in your browser.*

3. **Build for Production**:
   ```bash
   npm run build
   ```
   *Compiles and bundles the application into a highly-optimized `/dist` folder ready for deployment.*
