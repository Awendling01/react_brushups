import TaskItem from "./TaskItem";
import { useTasks } from '../contexts/TaskContext';

export default function TaskList() {
  const { filteredTasks } = useTasks();

  // Safety check for undefined filteredTasks during initial render
  if (!filteredTasks || filteredTasks.length === 0) {
    return <p style={{ marginTop: 12 }}>No tasks found.</p>;
  }

  return (
    <ul
      style={{
        listStyle: "none",
        padding: 0,
        margin: 0,
        border: "1px solid #eee",
        borderRadius: 4,
      }}
    >
      {filteredTasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  );
}