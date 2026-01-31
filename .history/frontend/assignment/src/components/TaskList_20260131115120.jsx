import API from "../services/api";

function TaskList({ tasks, refreshTasks }) {

  const deleteTask = async id => {
    await API.delete(`/api/tasks/${id}`);
    refreshTasks();
  };

  return (
    <li>
  <div className="task-content">
    <strong>{task.title}</strong>
    {task.description && (
      <p className="task-desc">{task.description}</p>
    )}
  </div>

  <button onClick={() => deleteTask(task._id)}>❌</button>
</li>
  );
}

export default TaskList;
