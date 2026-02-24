import { useState } from "react";
import { useTheme } from "./context/ThemeContext.jsx";
import Login from "./components/Login/Login.jsx";
import Header from "./components/Header/Header.jsx";
import Dashboard from "./components/Dashboard/Dashboard.jsx";
import { AppProvider } from "./context/AppContext.jsx";

function App() {
  const { isDark } = useTheme();
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("zenly_user");
    if (saved) {
      const parsed = JSON.parse(saved);
      // Forzar re-login si no tiene id_usuario (sesión pre-Supabase)
      if (parsed.id_usuario) return parsed;
      localStorage.removeItem("zenly_user");
    }
    return null;
  });

  const handleLogin = (userData) => {
    localStorage.setItem("zenly_user", JSON.stringify(userData));
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem("zenly_user");
    setUser(null);
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <AppProvider user={user}>
      <div
        className="min-h-screen theme-transition"
        style={{ background: "var(--bg-primary)" }}
      >
        <Header onLogout={handleLogout} />
        <Dashboard />
      </div>
    </AppProvider>
  );
}

export default App;
