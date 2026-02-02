# React Component Playground 

# React + Vite

# Prerequisites
- Node.js v18 or above
- npm (comes with Node.js)

---

## How to Run the Project

### Prerequisites
- Node.js v18 or above
- npm

### Steps to Run
1. Clone the repository
2. Open the project folder
3. Install dependencies
4. Start the project

```bash
npm install
npm run dev
```
### Project Structure

```
src/
│
├── components/
│   ├── Todo/
│   │   ├── TodoApp/
│   │   └── TodoItem/
│   │
│   ├── Forms/
│   │   └── UserForms/
│   │
│   ├── Progress/
│   │   └── MultiProgressBar/
│   │
│   ├── Timer/
│   │   └── CountdownTimer/
│   │
│   └── Search/
│       └── SearchList/
│
├── hooks/
│   └── useLocalStorage.js
│
├── App.jsx
└── main.jsx
```

### Components Overview

1. Todo Application

A task management app where users can add, complete, delete, and filter tasks with priority support.

⸻

2. User Form

A form that collects user details, validates input, toggles password visibility, and displays submitted data.

⸻

3. Multi Progress Bar

A progress bar system that calculates and displays progress based on multiple numeric inputs.

⸻

4. Advanced Countdown Timer

A countdown timer with start, pause, resume, and reset functionality that continues correctly after page refresh.

⸻

5. Live Search with Highlighting

A search component that filters a list of names and highlights matching text as the user types.

⸻

### Custom Hook

- useLocalStorage

A reusable hook that stores and retrieves component data from localStorage to persist state across page reloads.
