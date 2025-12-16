import { useState } from "react";
import "./App.css";
import "./index.css";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Editors from "./components/Editors";
import Projects from "./components/Projects";
import Login from "./components/Login";
import { useAuth } from "./context/AuthContext";

function App() {
  const { user } = useAuth(); // access logged user
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [page, setPage] = useState("dashboard");

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const renderPage = () => {
    switch (page) {
      case "dashboard": return <Dashboard />;
      case "editors": return <Editors />;
      case "projects": return <Projects />;
      default: return <Dashboard />;
    }
  };

  // If not logged in → show login page
  if (!user) return <Login />;

  return (
    <div className="app-wrapper">
      <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} setPage={setPage} />
      <div className="content-wrapper">
        <Header toggleSidebar={toggleSidebar} />
        <main className="main-content">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}

export default App;
