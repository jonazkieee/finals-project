import React from "react";
import { useAuth } from "../context/AuthContext";
import logo from "../assets/logo.png";

export default function Header({ page }) {
  const { logout, user } = useAuth();

  const pageTitle = {
    dashboard: "Agency Dashboard",
    editors: "Editors & Designers",
    projects: "Video Projects"
  };

  return (
    <header className="header">
      {/* LEFT BRAND */}
      <div className="header-brand">
        <img src={logo} alt="Acon Logo" />
        <h1>{pageTitle[page]}</h1>
      </div>

      {/* RIGHT */}
      <div className="header-actions">
        <span className="user-name">Admin: {user?.name}</span>
        <button onClick={logout}>Logout</button>
      </div>
    </header>
  );
}
