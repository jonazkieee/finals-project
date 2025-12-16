import React, { useState } from "react";
import ProjectCard from "./ProjectCard";
import { projects as projectData } from "../data/projects";
import { editors } from "../data/editors";

export default function Projects() {
  const [projects, setProjects] = useState(projectData);

  const assignEditor = (projectId, editorName) => {
    setProjects(prev =>
      prev.map(p =>
        p.id === projectId
          ? { ...p, assignedEditor: editorName }
          : p
      )
    );
  };

  return (
    <div className="dashboard">
      <section className="section">
        <h2>Project Management</h2>

        <div className="card-grid">
          {projects.map(project => (
            <div key={project.id}>
              <ProjectCard {...project} />

              {/* Assignment Control */}
              <div style={{ marginTop: "10px" }}>
                <select
                  value={project.assignedEditor || ""}
                  onChange={e =>
                    assignEditor(project.id, e.target.value)
                  }
                  style={{
                    width: "100%",
                    padding: "10px",
                    borderRadius: "8px",
                    border: "1px solid #ddd"
                  }}
                >
                  <option value="">Assign Editor</option>
                  {editors.map(editor => (
                    <option key={editor.name} value={editor.name}>
                      {editor.name} ({editor.role})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
