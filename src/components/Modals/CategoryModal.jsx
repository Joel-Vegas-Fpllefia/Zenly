import { useState } from "react";
import Modal from "../UI/Modal.jsx";
import { useApp } from "../../context/AppContext.jsx";
import { useTheme } from "../../context/ThemeContext.jsx";

const PRESET_COLORS = [
  "#ef4444", "#f97316", "#f59e0b", "#eab308",
  "#22c55e", "#10b981", "#14b8a6", "#06b6d4",
  "#3b82f6", "#6366f1", "#8b5cf6", "#a855f7",
  "#d946ef", "#ec4899", "#f43f5e", "#6b7280",
];

export default function CategoryModal({ isOpen, onClose }) {
  const { addCategory } = useApp();
  const { isDark } = useTheme();

  const [name, setName] = useState("");
  const [color, setColor] = useState(PRESET_COLORS[0]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    addCategory(name.trim(), color);
    setName("");
    setColor(PRESET_COLORS[0]);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Añadir Categoría">
      <form data-testid="category-form" onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--text-secondary)" }}>Nombre de la categoría</label>
          <input data-testid="category-name" type="text" value={name} onChange={(e) => setName(e.target.value)} className="input-dark w-full px-4 py-3 rounded-xl text-sm" placeholder="Ej: Suscripciones" autoFocus />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2" style={{ color: "var(--text-secondary)" }}>Color</label>
          <div data-testid="category-color-grid" className="grid grid-cols-8 gap-2">
            {PRESET_COLORS.map((c) => (
              <button
                key={c}
                type="button"
                data-testid={`category-color-${c.replace("#", "")}`}
                onClick={() => setColor(c)}
                className="w-8 h-8 rounded-full transition-all duration-150 cursor-pointer"
                style={{
                  backgroundColor: c,
                  transform: color === c ? "scale(1.25)" : "scale(1)",
                  outline: color === c ? `2px solid ${isDark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.3)"}` : "none",
                  outlineOffset: "2px",
                  boxShadow: color === c ? `0 0 12px ${c}66` : "none",
                }}
              />
            ))}
          </div>
          <div className="flex items-center gap-3 mt-3">
            <label className="text-sm" style={{ color: "var(--text-muted)" }}>Personalizado:</label>
            <input data-testid="category-color-custom" type="color" value={color} onChange={(e) => setColor(e.target.value)} className="w-8 h-8 rounded cursor-pointer border-0" />
            <span className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>{color}</span>
          </div>
        </div>

        <div data-testid="category-preview" className="flex items-center gap-2 p-3 rounded-xl" style={{ background: "var(--bg-subtle)", border: "1px solid var(--border-primary)" }}>
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color, boxShadow: `0 0 8px ${color}66` }} />
          <span className="text-sm" style={{ color: "var(--text-secondary)" }}>{name || "Vista previa"}</span>
        </div>

        <div className="flex gap-3 pt-2">
          <button data-testid="category-cancel" type="button" onClick={onClose} className="flex-1 py-2.5 rounded-xl transition-colors cursor-pointer text-sm font-medium" style={{ background: "var(--bg-subtle)", border: "1px solid var(--border-primary)", color: "var(--text-muted)" }}>Cancelar</button>
          <button data-testid="category-submit" type="submit" className="flex-1 py-2.5 text-white rounded-xl transition-all cursor-pointer text-sm font-semibold glow-violet" style={{ background: "linear-gradient(135deg, #a78bfa, #7c3aed)" }}>Crear categoría</button>
        </div>
      </form>
    </Modal>
  );
}
