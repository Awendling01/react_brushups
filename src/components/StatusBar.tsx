import { useTasks } from '../contexts/TaskContext';

export default function StatusBar() {
  const { tasks, filteredTasks } = useTasks();
  
  const nonDeletedTasks = tasks.filter(t => !t.deleted);
  
  return (
    <div style={{ marginTop: 12, fontSize: 14, color: "#444" }}>
      Showing {filteredTasks.length} of {nonDeletedTasks.length} tasks
    </div>
  );
}