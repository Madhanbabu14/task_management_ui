import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProjects, addProject } from "../features/projects/projectSlice";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { projects, loading, error } = useSelector((state) => state.projects);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    dispatch(fetchProjects());
  }, [dispatch]);

  const handleAddProject = async (e) => {
    e.preventDefault();
    if (!name) return;
    await dispatch(addProject({ name, description }));
    setName("");
    setDescription("");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif", background: "#f9f9f9", minHeight: "100vh" }}>
      {/* Header */}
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
        <h2 style={{ margin: 0 }}>Projects Dashboard</h2>
        <button
          onClick={handleLogout}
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
          Logout
        </button>
      </header>

      {/* Content */}
      <div style={{ padding: 20, maxWidth: 800, margin: "0 auto" }}>
        {/* Add Project Form */}
        <form
          onSubmit={handleAddProject}
          style={{
            marginBottom: 30,
            display: "flex",
            gap: "10px",
            flexWrap: "wrap",
          }}
        >
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Project Name"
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
            placeholder="Project Description"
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
            Add Project
          </button>
        </form>

        {/* Projects List */}
        {loading && <p>Loading projects...</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
            gap: 20,
          }}
        >
          {projects.map((p) => (
            <div
              key={p._id}
              style={{
                background: "white",
                padding: 20,
                borderRadius: 8,
                boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
              }}
            >
              <h3 style={{ marginTop: 0, color: "#1976d2" }}>{p.name}</h3>
              <p style={{ color: "#555" }}>
                {p.description || "No description provided"}
              </p>
              <small style={{ display: "block", marginBottom: 10, color: "#777" }}>
                Created: {new Date(p.createdAt).toLocaleDateString()}
              </small>
              <button
                onClick={() => navigate(`/projects/${p._id}`)}
                style={{
                  background: "#1976d2",
                  color: "white",
                  border: "none",
                  padding: "8px 12px",
                  borderRadius: 5,
                  cursor: "pointer",
                }}
              >
                View Tasks
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}