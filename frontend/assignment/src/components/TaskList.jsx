import API from "../services/api";

function TaskList({ tasks, refreshTasks }) {

  const deleteTask = async id => {
    await API.delete(`/api/tasks/${id}`);
    refreshTasks();
  };

  return (
    <ul className="task-list">
      {tasks.map(task => (
        <li key={task._id} className="task-item">
          <div className="task-content">
            <div className="task-header">
              <strong>{task.title}</strong>
              <span className={`status ${task.status.replace(" ", "-").toLowerCase()}`}>
                {task.status}
              </span>
            </div>

            {task.description && (
              <p className="task-desc">{task.description}</p>
            )}
          </div>

          <button
            className="delete-btn"
            onClick={() => deleteTask(task._id)}
            aria-label="Delete task"
          >
            ❌
          </button>
        </li>
      ))}
    </ul>
  );
}

export default TaskList;
