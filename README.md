# Todo Manager

A simple, single-page todo app built with React. Add tasks, edit them, mark them complete, or delete them. Todos are saved in the browser's local storage.

## Screenshots

### Empty State
![Todo app with an empty list](docs/screenshots/todo-empty.png)

### Active Todos
![Todo app with active todos](docs/screenshots/todo-active-items.png)

### Edited & Completed Todos
![Todo app with a completed and edited todo](docs/screenshots/todo-completed.png)

## Features

- Add todo items.
- Edit existing todo text.
- Mark todos as complete or incomplete.
- Delete todos.
- Persist the todo list in browser `localStorage`.
- Use React Context to share todo state and actions between components.
- Visually distinguish completed todos from active ones.

## Technologies

- **React 19** — UI components and application state.
- **Vite 8** — development server and production build.
- **Tailwind CSS 4** — utility-based styling.
- **JavaScript (ES modules)** — application code.
- **Browser localStorage** — client-side persistence.

There is no backend or database. Todo data is stored only in the current browser's local storage.

## Getting started

Install dependencies:

```bash
npm install
