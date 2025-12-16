import React from "react";

export default function Sidebar({ isOpen, toggleSidebar, setPage }) {
  const handleClick = (page) => {
    setPage(page);
    toggleSidebar(); // close on mobile
  };

  return (
    <>
      <aside className={`sidebar ${isOpen ? "open" : ""}`}>
        <div className="sidebar-logo">
          <h2>Acon Creatives</h2>
        </div>
        <nav>
          <ul>
            <li><button onClick={() => handleClick("dashboard")}>Dashboard</button></li>
            <li><button onClick={() => handleClick("editors")}>Editors</button></li>
            <li><button onClick={() => handleClick("projects")}>Projects</button></li>
          </ul>
        </nav>
      </aside>

      <div
        className={`sidebar-overlay ${isOpen ? "active" : ""}`}
        onClick={toggleSidebar}
      ></div>
    </>
  );
}
