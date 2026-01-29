import React from "react";
import { Link } from "react-router-dom";
import { useTasks } from "../context/TaskContext";

const Dashboard: React.FC = () => {
  const { tasks, deleteTask } = useTasks();

  if (tasks.length === 0) {
    return (
      <div className="app-container">
        <div className="empty-state">
          <h2>No tasks yet</h2>
          <p>Create your first task to get started.</p>
          <Link to="/new">Create Task</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      {tasks.map((task) => (
        <div className="card" key={task.id}>
          <h3>{task.title}</h3>
          <p>Status: {task.status}</p>
          <Link to={`/tasks/${task.id}`}>View</Link>{" "}
          <Link to={`/tasks/${task.id}/edit`}>Edit</Link>{" "}
          <button className="danger" onClick={() => deleteTask(task.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
};

export default Dashboard;
