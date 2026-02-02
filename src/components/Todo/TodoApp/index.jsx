import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

import styles from "./index.module.css";
import TodoItem from "../TodoItem";

import useLocalStorage from "../../../hooks/useLocalStorage";

function TodoApp() {
  const [tasks, setTasks] = useLocalStorage("todos", []);
  const [input, setInput] = useState("");
  const [priority, setPriority] = useState("medium");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");

  const handleAddTask = (event) => {
    event.preventDefault();

    if (input.trim() === "") return;

    const newTask = {
      id: uuidv4(),
      taskText: input.trim(),
      completed: false,
      priority,
    };

    setTasks([...tasks, newTask]);
    setInput("");
  };

  const toggleComplete = (id) => {
    setTasks(
      tasks.map((eachTask) =>
        eachTask.id === id
          ? { ...eachTask, completed: !eachTask.completed }
          : eachTask,
      ),
    );
  };

  const handleDelete = (id) => {
    setTasks(tasks.filter((eachTask) => eachTask.id !== id));
  };


  const filteredTasks = tasks.filter((task) => {
    // status filter
    if (statusFilter === "active" && task.completed) return false;
    if (statusFilter === "completed" && !task.completed) return false;

    // priority filter
    if (priorityFilter !== "all" && task.priority !== priorityFilter)
      return false;

    return true;
  });

  return (
    <div className={styles.container}>
      <h1>Todo App</h1>

      <form onSubmit={handleAddTask} className={styles.form}>
        <input
          type="text"
          placeholder="Add a task..."
          value={input}
          onChange={(event) => setInput(event.target.value)}
        />
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <button type="submit" className={styles.addbtn}>Add</button>
      </form>

      <div className={styles.filterControls}>
        <button onClick={() => setStatusFilter("all")}>All</button>
        <button onClick={() => setStatusFilter("active")}>Active</button>
        <button onClick={() => setStatusFilter("completed")}>Completed</button>
      </div>

      <div className={styles.priorityFilter}>
        <label>Filter by priority: </label>
        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
        >
          <option value="all">All</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      {filteredTasks.length === 0 ? (
        <div className={styles.emptyState}>
          No tasks found
        </div>
      ) : (
        <ul className={styles.list}>
          {filteredTasks.map((task) => (
            <TodoItem
              key={task.id}
              task={task}
              onDelete={handleDelete}
              onToggle={toggleComplete}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

export default TodoApp;
