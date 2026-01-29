import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";
import { useTasks } from "../context/TaskContext";
import type { Task } from "../types/task";

interface TaskFormProps {
  mode: "create" | "edit";
}

const TaskForm = ({ mode }: TaskFormProps) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { tasks, addTask, updateTask } = useTasks();

  const existingTask = mode === "edit" ? tasks.find((t) => t.id === id) : null;

  const [title, setTitle] = useState(existingTask?.title || "");
  const [description, setDescription] = useState(
    existingTask?.description || "",
  );
  const [error, setError] = useState("");

  useEffect(() => {
    if (mode === "edit" && !existingTask) {
      navigate("/");
    }
  }, [mode, existingTask, navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      setError("Title is required");
      return;
    }

    if (mode === "create") {
      const newTask: Task = {
        id: uuidv4(),
        title: title.trim(),
        description: description.trim(),
        status: "pending",
        createdAt: new Date(),
      };

      addTask(newTask);
    } else if (existingTask) {
      updateTask({
        ...existingTask,
        title: title.trim(),
        description: description.trim(),
      });
    }

    navigate("/");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>{mode === "create" ? "New Task" : "Edit Task"}</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <input
        type="text"
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button type="submit">
        {mode === "create" ? "Create Task" : "Update Task"}
      </button>
    </form>
  );
};

export default TaskForm;