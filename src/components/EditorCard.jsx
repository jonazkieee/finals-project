import React from "react";

export default function EditorCard({
  name,
  role,
  status,
  niche,
  software,
  contact,
  sampleLink,
  rates
}) {
  const statusColor =
    status === "Available" ? "#4CAF50" :
    status === "Busy" ? "#FFC107" : "#B0BEC5";

  return (
    <div className="editor-card">
      <div className="editor-header">
        <h3>{name}</h3>
        <span className="status" style={{ backgroundColor: statusColor }}>
          {status}
        </span>
      </div>

      <p className="editor-role">{role}</p>
      <p><strong>Niche:</strong> {niche}</p>
      <p><strong>Software:</strong> {software.join(", ")}</p>

      <div className="editor-rates">
        <h4>Editing Rates</h4>
        <p>🎬 Teaser: {rates.teaser}</p>
        <p>🎞 Highlight: {rates.highlight}</p>
        <p>📽 Documentary: {rates.documentary}</p>
      </div>

      <div className="editor-footer">
        <a href={sampleLink} target="_blank" rel="noreferrer">
          View Sample Work
        </a>
        <span>{contact}</span>
      </div>
    </div>
  );
}
