import { useDispatch } from "react-redux";
import { toggleTask, editTask } from "../Redux/actions";
import { useState } from "react";

const Task = ({ task }) => {
  const dispatch = useDispatch();
  const [editText, setEditText] = useState(task.description);

  return (
    <div className="task-item">
      <input
        type="checkbox"
        checked={task.isDone}
        onChange={() => dispatch(toggleTask(task.id))}
      />

      <input
        className={`task-description ${task.isDone ? "done" : ""}`}
        value={editText}
        onChange={(e) => setEditText(e.target.value)}
      />

      <button
        className="edit-button"
        onClick={() =>
          dispatch(editTask(task.id, editText))
        }
      >
        Edit
      </button>
    </div>
  );
};

export default Task;
