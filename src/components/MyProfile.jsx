import { editors } from "../data/editors";

export default function MyProfile() {
  const editor = editors[0]; // simulate logged-in editor

  return (
    <div className="dashboard">
      <h2>My Profile</h2>
      <p><strong>Name:</strong> {editor.name}</p>
      <p><strong>Skills:</strong> {editor.skills}</p>
      <p><strong>Status:</strong> {editor.status}</p>
      <p><strong>Workload:</strong> {editor.workload}</p>
    </div>
  );
}
