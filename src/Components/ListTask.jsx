import { useSelector, useDispatch } from "react-redux";
import Task from "./Task";
import { setFilter } from "../Redux/actions";

const ListTask = () => {
  const { tasks, filter } = useSelector((state) => state);
  const dispatch = useDispatch();

  const filteredTasks =
    filter === "done"
      ? tasks.filter((t) => t.isDone)
      : filter === "notDone"
      ? tasks.filter((t) => !t.isDone)
      : tasks;

  return (
    <div className="list-task-container">
      <div className="filter-buttons">
        <button className="filter-button" onClick={() => dispatch(setFilter("all"))}>All</button>
        <button className="filter-button" onClick={() => dispatch(setFilter("done"))}>Done</button>
        <button className="filter-button" onClick={() => dispatch(setFilter("notDone"))}>Not Done</button>
      </div>

      {filteredTasks.map((task) => (
        <Task key={task.id} task={task} />
      ))}
    </div>
  );
};

export default ListTask;
