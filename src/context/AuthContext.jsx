import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

/**
 * Registered users (mock database)
 * Replace with API later
 */
const REGISTERED_USERS = [
  { username: "jonas", password: "1234", name: "jonas" },
  { username: "editor", password: "editor123", name: "Editor User" }
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // Load user from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) setUser(JSON.parse(stored));
  }, []);

  const login = (username, password) => {
    // STRICT check
    const foundUser = REGISTERED_USERS.find(
      (u) => u.username === username && u.password === password
    );

    if (!foundUser) return false;

    const loggedUser = { name: foundUser.name, username: foundUser.username };
    setUser(loggedUser);
    localStorage.setItem("user", JSON.stringify(loggedUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
