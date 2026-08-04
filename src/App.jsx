import { useEffect, useState, useCallback } from "react";
import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import ToastStack from "./components/ToastStack";
import Home from "./pages/Home";
import Users from "./pages/Users";
import { SEED_USERS } from "./data/seedUsers";
const STORAGE_KEY = "roster.users";
const THEME_KEY = "roster.theme";


function App() {
  const [users, setUsers] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return Array.isArray(saved) ? saved : SEED_USERS;
    } catch {
      return SEED_USERS;
    }
  });

  const [theme, setTheme] = useState(
    () => localStorage.getItem(THEME_KEY) || "light"
  );
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  const showToast = useCallback((message, type = "success") => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, message, type }]);
    setTimeout(() => {
      setToasts((t) => t.filter((toast) => toast.id !== id));
    }, 3200);
  }, []);

  const addUser = (user) => {
    setUsers((prev) => [...prev, { ...user, id: Date.now() }]);
  };

  const updateUser = (updated) => {
    setUsers((prev) => prev.map((u) => (u.id === updated.id ? updated : u)));
  };

  const deleteUser = (id) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  return (
    <div className="app-shell">
      <Sidebar
        userCount={users.length}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="app-main">
        <Topbar
          onMenuClick={() => setSidebarOpen(true)}
          theme={theme}
          onToggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
        />

        <div className="app-content">
          <Routes>
            <Route path="/" element={<Home users={users} />} />
            <Route
              path="/users"
              element={
                <Users
                  users={users}
                  addUser={addUser}
                  updateUser={updateUser}
                  deleteUser={deleteUser}
                  showToast={showToast}
                />
              }
            />
          </Routes>
        </div>
      </div>

      <ToastStack toasts={toasts} />
    </div>
  );
}

export default App;
