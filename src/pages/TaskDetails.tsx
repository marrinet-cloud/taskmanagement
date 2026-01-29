import React from "react";
import { useParams, Link } from "react-router-dom";
import { useTasks } from "../context/TaskContext";

const TaskDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { tasks } = useTasks();

  const task = tasks.find((t) => t.id === id);

  if (!task) return <p>Task not found</p>;

  return (
    <div>
      <h2>{task.title}</h2>
      <p>Status: {task.status}</p>
      <p>Created: {task.createdAt.toLocaleString()}</p>
      <Link to={`/tasks/${task.id}/edit`}>Edit</Link>
      <Link to="/">Back</Link>
    </div>
  );
};

export default TaskDetails;