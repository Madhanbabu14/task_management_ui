import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchTasks,
  addTask,
  updateTask,
  deleteTask,
} from "../features/tasks/taskSlice";
import { useParams, useNavigate } from "react-router-dom";
import { fetchProjects } from "../features/projects/projectSlice";

export default function ProjectDetail() {
  const { projectId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { tasks, loading, error } = useSelector((state) => state.tasks);
  const { projects } = useSelector((state) => state.projects);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editingTask, setEditingTask] = useState(null); // holds task being edited
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");

  const project = projects.find((p) => p._id === projectId);

  useEffect(() => {
    if (!project) dispatch(fetchProjects());
    if (projectId) dispatch(fetchTasks(projectId));
  }, [dispatch, projectId, project]);

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!title) return;

    await dispatch(
      addTask({
        projectId,
        task: { title, description, status: "todo" },
      })
    );

    setTitle("");
    setDescription("");
  };

  const handleUpdateTask = async (taskId) => {
    await dispatch(
      updateTask({
        taskId,
        updates: { title: editTitle, description: editDescription },
      })
    );
    setEditingTask(null);
  };

  const handleDeleteTask = async (taskId) => {
      await dispatch(deleteTask(taskId));
  };

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        background: "#f9f9f9",
        minHeight: "100vh",
      }}
    >
      <header
        style={{
          background: "#1976d2",
          color: "white",
          padding: "15px 20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2 style={{ margin: 0 }}>{project ? project.name : "Project"} - Tasks</h2>
        <button
          onClick={() => navigate("/dashboard")}
          style={{
            background: "white",
            color: "#1976d2",
            border: "none",
            padding: "8px 15px",
            borderRadius: "5px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Back to Dashboard
        </button>
      </header>

      <div style={{ padding: 20, maxWidth: 800, margin: "0 auto" }}>
        <form
          onSubmit={handleAddTask}
          style={{
            marginBottom: 30,
            display: "flex",
            gap: "10px",
            flexWrap: "wrap",
          }}
        >
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Task Title"
            required
            style={{
              flex: 1,
              padding: 10,
              borderRadius: 5,
              border: "1px solid #ccc",
            }}
          />
          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Task Description"
            style={{
              flex: 2,
              padding: 10,
              borderRadius: 5,
              border: "1px solid #ccc",
            }}
          />
          <button
            type="submit"
            style={{
              background: "#1976d2",
              color: "white",
              border: "none",
              padding: "10px 20px",
              borderRadius: 5,
              cursor: "pointer",
            }}
          >
            Add Task
          </button>
        </form>

        {loading && <p>Loading tasks...</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
            gap: 20,
          }}
        >
          {tasks.map((task) => (
            <div
              key={task._id}
              style={{
                background: "white",
                padding: 20,
                borderRadius: 8,
                boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
              }}
            >
              {editingTask === task._id ? (
                <>
                  <input
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    style={{
                      width: "100%",
                      marginBottom: 8,
                      padding: 8,
                      border: "1px solid #ccc",
                      borderRadius: 5,
                    }}
                  />
                  <input
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                    style={{
                      width: "100%",
                      marginBottom: 8,
                      padding: 8,
                      border: "1px solid #ccc",
                      borderRadius: 5,
                    }}
                  />
                  <button
                    onClick={() => handleUpdateTask(task._id)}
                    style={{
                      background: "#388e3c",
                      color: "white",
                      padding: "6px 12px",
                      border: "none",
                      borderRadius: 5,
                      cursor: "pointer",
                      marginRight: 8,
                    }}
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setEditingTask(null)}
                    style={{
                      background: "#ccc",
                      color: "black",
                      padding: "6px 12px",
                      border: "none",
                      borderRadius: 5,
                      cursor: "pointer",
                    }}
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <h3 style={{ marginTop: 0, color: "#1976d2" }}>{task.title}</h3>
                  <p style={{ color: "#555" }}>
                    {task.description || "No description"}
                  </p>
                  <p
                    style={{
                      fontSize: "0.9em",
                      fontWeight: "bold",
                      color: task.status === "todo" ? "#d32f2f" : "#388e3c",
                    }}
                  >
                    Status: {task.status}
                  </p>
                  {task.assignee && (
                    <small style={{ color: "#777" }}>
                      Assigned to: {task.assignee}
                    </small>
                  )}
                  <div style={{ marginTop: 10 }}>
                    <button
                      onClick={() => {
                        setEditingTask(task._id);
                        setEditTitle(task.title);
                        setEditDescription(task.description || "");
                      }}
                      style={{
                        background: "#1976d2",
                        color: "white",
                        border: "none",
                        padding: "6px 12px",
                        borderRadius: 5,
                        cursor: "pointer",
                        marginRight: 8,
                      }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteTask(task._id)}
                      style={{
                        background: "#d32f2f",
                        color: "white",
                        border: "none",
                        padding: "6px 12px",
                        borderRadius: 5,
                        cursor: "pointer",
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
