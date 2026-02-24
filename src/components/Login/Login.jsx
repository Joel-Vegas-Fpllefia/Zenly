import { useState } from "react";
import { supabase } from "../../lib/supabase.js";
import { useTheme } from "../../context/ThemeContext.jsx";

export default function Login({ onLogin }) {
  const { isDark } = useTheme();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { data, error: dbError } = await supabase
        .from("usuarios")
        .select("*")
        .eq("usuario", username)
        .eq("contrasena", password)
        .single();

      if (dbError || !data) {
        setError("Usuario o contraseña incorrectos");
      } else {
        onLogin({
          id_usuario: data.id_usuario,
          usuario: data.usuario,
          name: data.usuario,
        });
      }
    } catch (err) {
      setError("Error de conexión con el servidor");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      data-testid="login-page"
      className="min-h-screen flex items-center justify-center theme-transition"
      style={{
        background: isDark
          ? "linear-gradient(135deg, #0f1117 0%, #1a1f35 50%, #0f1117 100%)"
          : "linear-gradient(135deg, #f0fdf4 0%, #ecfdf5 30%, #f0f9ff 70%, #f5f3ff 100%)",
      }}
    >
      {/* Decorative orbs */}
      <div
        className="fixed top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full blur-3xl pointer-events-none"
        style={{
          background: "radial-gradient(circle, #34d399, transparent)",
          opacity: "var(--orb-green-opacity)",
        }}
      />
      <div
        className="fixed bottom-[-20%] right-[-10%] w-[400px] h-[400px] rounded-full blur-3xl pointer-events-none"
        style={{
          background: "radial-gradient(circle, #818cf8, transparent)",
          opacity: "var(--orb-violet-opacity)",
        }}
      />

      <div
        data-testid="login-card"
        className="glass-card rounded-3xl p-8 w-full max-w-sm mx-4 relative"
        style={{ boxShadow: "var(--shadow-modal)" }}
      >
        {/* Logo / Título */}
        <div className="text-center mb-8">
          <div
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4"
            style={{ background: "linear-gradient(135deg, #34d399, #059669)" }}
          >
            <span className="text-3xl">💰</span>
          </div>
          <h1
            data-testid="login-title"
            className="text-2xl font-bold tracking-tight"
            style={{ color: "var(--text-primary)" }}
          >
            Zenly
          </h1>
          <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>
            Gestor de gastos
          </p>
        </div>

        <form
          data-testid="login-form"
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <div>
            <label
              className="block text-sm font-medium mb-1.5"
              style={{ color: "var(--text-secondary)" }}
            >
              Usuario
            </label>
            <input
              data-testid="login-username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="input-dark w-full px-4 py-3 rounded-xl text-sm"
              placeholder="Introduce tu usuario"
              autoFocus
            />
          </div>

          <div>
            <label
              className="block text-sm font-medium mb-1.5"
              style={{ color: "var(--text-secondary)" }}
            >
              Contraseña
            </label>
            <input
              data-testid="login-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input-dark w-full px-4 py-3 rounded-xl text-sm"
              placeholder="Introduce tu contraseña"
            />
          </div>

          {error && (
            <p
              data-testid="login-error"
              className="text-sm text-center py-2.5 rounded-xl"
              style={{
                background: "var(--expense-bg)",
                color: "var(--expense-text)",
                border: `1px solid ${isDark ? "rgba(248,113,113,0.2)" : "rgba(239,68,68,0.15)"}`,
              }}
            >
              {error}
            </p>
          )}

          <button
            data-testid="login-submit"
            type="submit"
            disabled={loading}
            className="w-full py-3 text-white font-semibold rounded-xl transition-all duration-200 cursor-pointer text-sm glow-emerald disabled:opacity-60"
            style={{ background: "linear-gradient(135deg, #34d399, #059669)" }}
          >
            {loading ? "Conectando..." : "Iniciar sesión"}
          </button>
        </form>
      </div>
    </div>
  );
}
