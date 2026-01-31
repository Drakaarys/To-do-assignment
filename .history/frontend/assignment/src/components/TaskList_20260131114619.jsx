import API from "../services/api";

function TaskList({ tasks, refreshTasks }) {

  const deleteTask = async id => {
    await API.delete(`/api/tasks/${id}`);
    refreshTasks();
  };

  return (
    <ul>
      {tasks.map(task => (
        <li key={task._id}>
          <strong>{task.title}</strong> — {task.status}
          <button onClick={() => deleteTask(task._id)}>❌</button>
        </li>
      ))}
    </ul>
  );
}

export default TaskList;
