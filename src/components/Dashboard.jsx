import React, { useState } from "react";
import { editors as editorData } from "../data/editors";
import { projects as projectData } from "../data/projects";

export default function Dashboard() {
  const [editors, setEditors] = useState(editorData);
  const [projects, setProjects] = useState(projectData);

  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    role: "",
    software: "",
    status: ""
  });

  /* ===================== */
  /* EDIT FUNCTIONS */
  /* ===================== */
  const startEdit = (editor) => {
    setEditingId(editor.id);
    setFormData({
      name: editor.name,
      role: editor.role,
      software: editor.software,
      status: editor.status
    });
  };

  const saveEdit = (id) => {
    setEditors(editors.map(editor =>
      editor.id === id ? { ...editor, ...formData } : editor
    ));
    setEditingId(null);
  };

  const cancelEdit = () => {
    setEditingId(null);
  };

  /* ===================== */
  /* DELETE FUNCTIONS */
  /* ===================== */
  const deleteEditor = (id) => {
    if (window.confirm("Delete this editor?")) {
      setEditors(editors.filter(editor => editor.id !== id));
    }
  };

  const deleteProject = (id) => {
    if (window.confirm("Delete this project?")) {
      setProjects(projects.filter(project => project.id !== id));
    }
  };

  return (
    <div className="dashboard">

      {/* ===================== */}
      {/* PROJECTS */}
      {/* ===================== */}
      <section className="section">
        <h2>Ongoing Projects</h2>

        <div className="card-grid">
          {projects.map(project => (
            <div className="project-card" key={project.id}>
              <h3>{project.title}</h3>
              <p><strong>Type:</strong> {project.type}</p>
              <p><strong>Deadline:</strong> {project.deadline}</p>
              <p><strong>Assigned Editor:</strong> {project.assignedEditor}</p>

              <span className="status" style={{ background: "#2196F3" }}>
                {project.status}
              </span>

              <button
                style={{ marginTop: "15px", background: "#F44336", color: "#fff" }}
                onClick={() => deleteProject(project.id)}
              >
                Delete Project
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* ===================== */}
      {/* EDITORS */}
      {/* ===================== */}
      <section className="section" style={{ marginTop: "40px" }}>
        <h2>Editors</h2>

        <div className="card-grid">
          {editors.map(editor => (
            <div className="editor-card" key={editor.id}>

              {editingId === editor.id ? (
                <>
                  <input
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Name"
                  />

                  <input
                    value={formData.role}
                    onChange={e => setFormData({ ...formData, role: e.target.value })}
                    placeholder="Role"
                  />

                  <input
                    value={formData.software}
                    onChange={e => setFormData({ ...formData, software: e.target.value })}
                    placeholder="Software"
                  />

                  <select
                    value={formData.status}
                    onChange={e => setFormData({ ...formData, status: e.target.value })}
                  >
                    <option>Available</option>
                    <option>Busy</option>
                    <option>On Leave</option>
                  </select>

                  <div style={{ marginTop: "10px", display: "flex", gap: "10px" }}>
                    <button onClick={() => saveEdit(editor.id)}>Save</button>
                    <button onClick={cancelEdit} style={{ background: "#999" }}>
                      Cancel
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <h3>{editor.name}</h3>
                  <p><strong>Role:</strong> {editor.role}</p>
                  <p><strong>Software:</strong> {editor.software}</p>

                  <span
                    className="status"
                    style={{
                      background:
                        editor.status === "Available"
                          ? "#4CAF50"
                          : editor.status === "Busy"
                          ? "#FFC107"
                          : "#9E9E9E"
                    }}
                  >
                    {editor.status}
                  </span>

                  <div style={{ marginTop: "15px", display: "flex", gap: "10px" }}>
                    <button onClick={() => startEdit(editor)}>Edit</button>
                    <button
                      onClick={() => deleteEditor(editor.id)}
                      style={{ background: "#F44336", color: "#fff" }}
                    >
                      Delete
                    </button>
                  </div>
                </>
              )}

            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
