import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../Redux/actions";

const AddTask = () => {
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (text.trim()) {
      dispatch(
        addTask({
          id: Date.now(),
          description: text,
          isDone: false,
        })
      );
      setText("");
    }
  };

  return (
    <div className="add-task-container">
      <input
        className="task-input"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="New task..."
      />
      <button className="add-button" onClick={handleAdd}>Add</button>
    </div>
  );
};

export default AddTask;
