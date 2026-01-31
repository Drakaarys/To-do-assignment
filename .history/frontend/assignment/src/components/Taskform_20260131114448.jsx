import { useState } from "react";
import API from "../services/api";

function TaskForm({ refreshTasks }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "Pending"
  });

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    await API.post("/api/tasks", form);
    setForm({ title: "", description: "", status: "Pending" });
    refreshTasks();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="title"
        placeholder="Title"
        value={form.title}
        onChange={handleChange}
        required
      />
      <input
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
      />
      <select name="status" value={form.status} onChange={handleChange}>
        <option>Pending</option>
        <option>In Progress</option>
        <option>Completed</option>
      </select>
      <button>Add Task</button>
    </form>
  );
}

export default TaskForm;
