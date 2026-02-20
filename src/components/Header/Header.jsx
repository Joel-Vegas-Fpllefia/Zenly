import { useApp } from "../../context/AppContext.jsx";
import { useTheme } from "../../context/ThemeContext.jsx";

export default function Header({ onLogout }) {
  const { user } = useApp();
  const { isDark, toggleTheme } = useTheme();

  return (
    <header
      data-testid="header"
      className="sticky top-0 z-40 px-4 sm:px-6 py-3 flex items-center justify-between theme-transition"
      style={{
        background: isDark ? "rgba(15, 17, 23, 0.8)" : "rgba(255, 255, 255, 0.8)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: `1px solid var(--border-primary)`,
      }}
    >
      {/* Logo + nombre app */}
      <div data-testid="header-logo" className="flex items-center gap-3">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center"
          style={{ background: "linear-gradient(135deg, #34d399, #059669)" }}
        >
          <span className="text-lg">💰</span>
        </div>
        <span className="text-xl font-bold tracking-tight" style={{ color: "var(--text-primary)" }}>Zenly</span>
      </div>

      {/* Usuario + theme toggle + logout */}
      <div className="flex items-center gap-2 sm:gap-4">
        {/* Theme toggle */}
        <button
          data-testid="theme-toggle"
          onClick={toggleTheme}
          className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 cursor-pointer text-lg"
          style={{ background: "var(--bg-subtle)" }}
          title={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
        >
          {isDark ? "☀️" : "🌙"}
        </button>

        <div data-testid="header-user" className="flex items-center gap-2.5">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #34d399, #059669)" }}
          >
            <span className="text-white text-sm font-semibold">
              {user.name.charAt(0).toUpperCase()}
            </span>
          </div>
          <span
            data-testid="header-username"
            className="text-sm font-medium hidden sm:block"
            style={{ color: "var(--text-secondary)" }}
          >
            {user.name}
          </span>
        </div>

        <button
          data-testid="header-logout"
          onClick={onLogout}
          className="px-3 py-1.5 text-sm rounded-lg transition-colors cursor-pointer"
          style={{ color: "var(--text-muted)", background: "var(--bg-subtle)" }}
        >
          Cerrar sesión
        </button>
      </div>
    </header>
  );
}
