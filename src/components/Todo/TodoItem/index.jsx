import styles from "./index.module.css";

import { MdDelete } from "react-icons/md";

function TodoItem(props) {
  const { task, onDelete, onToggle, updatePriority } = props;
  return (
    <li className={`${styles.item} ${styles[task.priority]}`}>
      <div>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />

        <span className={task.completed ? styles.done : ""}>
          {task.taskText}
        </span>
      </div>

      <div>
       
        <button
          className={styles.deleteBtn}
          onClick={() => onDelete(task.id)}
          aria-label="Delete Task Button"
        >
          <MdDelete size={20} />
        </button>
      </div>
    </li>
  );
}

export default TodoItem;

//  <select
//           className={`${styles.prioritySelect} ${styles[task.priority]}`}
//           value={task.priority}
//           onChange={(event) => updatePriority(task.id, event.target.value)}
//         >
//           <option value="low">Low</option>
//           <option value="medium">Medium</option>
//           <option value="high">High</option>
//         </select>