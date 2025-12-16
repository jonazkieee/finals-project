import React from "react";

export default function ProjectCard({
  title,
  type,
  deadline,
  status,
  assignedEditor
}) {
  const statusColor =
    status === "Ongoing" ? "#2196F3" :
    status === "Pending" ? "#FFC107" :
    "#4CAF50";

  return (
    <div className="project-card">
      <h3>{title}</h3>

      <p><strong>Project Type:</strong> {type}</p>
      <p><strong>Deadline:</strong> {deadline}</p>

      <p>
        <strong>Assigned Editor:</strong>{" "}
        {assignedEditor ? assignedEditor : "Not Assigned"}
      </p>

      <span
        className="status"
        style={{ backgroundColor: statusColor }}
      >
        {status}
      </span>
    </div>
  );
}
