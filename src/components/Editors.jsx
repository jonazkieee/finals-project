import React from "react";
import EditorCard from "./EditorCard";
import { editors } from "../data/editors";

export default function Editors() {
  return (
    <div className="dashboard">
      <section className="section">
        <h2>Editors & Designers</h2>

        <div className="card-grid">
          {editors.map(editor => (
            <EditorCard key={editor.name} {...editor} />
          ))}
        </div>
      </section>
    </div>
  );
}
