import { useState, useEffect } from "react";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import "./App.css";

function App() {

  const [page, setPage] = useState("login");
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Check if user is already logged in on component mount
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsAuthenticated(true);
      setPage("dashboard");
    }
  }, []);

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
    setPage("dashboard");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsAuthenticated(false);
    setPage("login");
  };

  return (
    <div>

      <div className="navbar">
        <h1>ShareSphere</h1>
        <p>Smart Community Resource Sharing Platform</p>
      </div>

      {isAuthenticated ? (
        <div className="tabs">
          <button onClick={() => setPage("dashboard")}>
            Dashboard
          </button>
          <button onClick={handleLogout}>
            Logout
          </button>
        </div>
      ) : (
        <div className="tabs">
          <button onClick={() => setPage("register")}>
            Register
          </button>
          <button onClick={() => setPage("login")}>
            Login
          </button>
        </div>
      )}

      {!isAuthenticated && page === "register" && <Register onLoginSuccess={handleLoginSuccess} />}

      {!isAuthenticated && page === "login" && <Login onLoginSuccess={handleLoginSuccess} />}

      {isAuthenticated && page === "dashboard" && <Dashboard />}
    </div>
  );
}

export default App;