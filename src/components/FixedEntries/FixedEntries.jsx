import { useState } from "react";
import { useApp } from "../../context/AppContext.jsx";

export default function FixedEntries() {
  const {
    fixedEntries,
    addFixedEntry,
    editFixedEntry,
    deleteFixedEntry,
    categories,
    getCategoryById,
  } = useApp();

  const [saving, setSaving] = useState(false);

  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    type: "gasto",
    amount: "",
    categoryId: "",
  });

  const fixedIngresos = fixedEntries.filter((e) => e.type === "ingreso");
  const fixedGastos = fixedEntries.filter((e) => e.type === "gasto");
  const totalFixedIngresos = fixedIngresos.reduce((s, e) => s + e.amount, 0);
  const totalFixedGastos = fixedGastos.reduce((s, e) => s + e.amount, 0);

  const resetForm = () => {
    setForm({ type: "gasto", amount: "", categoryId: "" });
    setIsAdding(false);
    setEditingId(null);
  };

  const handleSave = async () => {
    if (!form.amount || !form.categoryId) return;
    setSaving(true);
    try {
      if (editingId) {
        await editFixedEntry(editingId, {
          type: form.type,
          amount: parseFloat(form.amount),
          categoryId: parseInt(form.categoryId),
        });
      } else {
        await addFixedEntry({
          type: form.type,
          amount: parseFloat(form.amount),
          categoryId: parseInt(form.categoryId),
        });
      }
    } finally {
      setSaving(false);
    }
    resetForm();
  };

  const startEdit = (entry) => {
    setForm({
      type: entry.type,
      amount: entry.amount.toString(),
      categoryId: entry.categoryId.toString(),
    });
    setEditingId(entry.id);
    setIsAdding(true);
  };

  const renderEntryRow = (entry) => {
    const cat = getCategoryById(entry.categoryId);
    const isIngreso = entry.type === "ingreso";
    return (
      <div
        key={entry.id}
        data-testid={`fixed-entry-${entry.id}`}
        className="flex items-center justify-between py-2.5 px-3 rounded-xl transition-colors group"
        style={{ cursor: "default" }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-2.5 h-2.5 rounded-full"
            style={{
              backgroundColor: cat?.color || "#6b7280",
              boxShadow: `0 0 6px ${cat?.color || "#6b7280"}44`,
            }}
          />
          <span
            data-testid={`fixed-entry-concept-${entry.id}`}
            className="text-sm"
            style={{ color: "var(--text-secondary)" }}
          >
            {cat?.name || "Sin categoría"}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span
            data-testid={`fixed-entry-amount-${entry.id}`}
            className="text-sm font-semibold tabular-nums"
            style={{
              color: isIngreso ? "var(--income-text)" : "var(--expense-text)",
            }}
          >
            {isIngreso ? "+" : "-"}
            {entry.amount.toFixed(2)} €
          </span>
          <div className="opacity-0 group-hover:opacity-100 flex gap-1 transition-opacity">
            <button
              data-testid={`fixed-entry-edit-${entry.id}`}
              onClick={() => startEdit(entry)}
              className="p-1 cursor-pointer text-xs"
              style={{ color: "var(--text-muted)" }}
            >
              ✏️
            </button>
            <button
              data-testid={`fixed-entry-delete-${entry.id}`}
              onClick={() => deleteFixedEntry(entry.id)}
              className="p-1 cursor-pointer text-xs"
              style={{ color: "var(--text-muted)" }}
            >
              🗑️
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div
      data-testid="fixed-entries"
      className="glass-card rounded-2xl overflow-hidden"
    >
      <div
        className="px-5 py-4 flex items-center justify-between"
        style={{ borderBottom: "1px solid var(--border-primary)" }}
      >
        <div>
          <h3
            className="text-sm font-semibold"
            style={{ color: "var(--text-secondary)" }}
          >
            Gastos e Ingresos Fijos
          </h3>
          <p className="text-xs mt-0.5" style={{ color: "var(--text-faint)" }}>
            Se aplican cada mes automáticamente
          </p>
        </div>
        <button
          data-testid="fixed-entry-add-btn"
          onClick={() => {
            resetForm();
            setIsAdding(true);
          }}
          className="px-3 py-1.5 text-xs rounded-lg transition-colors cursor-pointer font-medium"
          style={{
            background: "var(--bg-subtle)",
            border: "1px solid var(--border-primary)",
            color: "var(--text-secondary)",
          }}
        >
          + Añadir fijo
        </button>
      </div>

      <div className="p-5 space-y-4">
        {isAdding && (
          <div
            data-testid="fixed-entry-form"
            className="p-4 rounded-xl space-y-3"
            style={{
              background: "var(--bg-subtle)",
              border: "1px solid var(--border-primary)",
            }}
          >
            <div className="grid grid-cols-2 gap-3">
              <select
                data-testid="fixed-entry-type"
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
                className="select-dark px-3 py-2 rounded-lg text-sm"
              >
                <option value="gasto">Gasto fijo</option>
                <option value="ingreso">Ingreso fijo</option>
              </select>
              <input
                data-testid="fixed-entry-amount"
                type="number"
                step="0.01"
                min="0.01"
                placeholder="Cantidad"
                value={form.amount}
                onChange={(e) => setForm({ ...form, amount: e.target.value })}
                className="input-dark px-3 py-2 rounded-lg text-sm"
              />
            </div>
            <div>
              <select
                data-testid="fixed-entry-category"
                value={form.categoryId}
                onChange={(e) =>
                  setForm({ ...form, categoryId: e.target.value })
                }
                className="select-dark w-full px-3 py-2 rounded-lg text-sm"
              >
                <option value="">Categoría</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex gap-2 justify-end">
              <button
                data-testid="fixed-entry-form-cancel"
                onClick={resetForm}
                className="px-3 py-1.5 text-xs rounded-lg cursor-pointer"
                style={{
                  color: "var(--text-muted)",
                  background: "var(--bg-subtle)",
                }}
              >
                Cancelar
              </button>
              <button
                data-testid="fixed-entry-form-save"
                onClick={handleSave}
                disabled={saving}
                className="px-3 py-1.5 text-xs text-white rounded-lg cursor-pointer font-semibold disabled:opacity-60"
                style={{
                  background: "linear-gradient(135deg, #34d399, #059669)",
                }}
              >
                {saving ? "Guardando..." : editingId ? "Guardar" : "Añadir"}
              </button>
            </div>
          </div>
        )}

        {fixedIngresos.length > 0 && (
          <div data-testid="fixed-incomes-section">
            <div className="flex items-center justify-between mb-1">
              <h4
                className="text-xs font-medium uppercase tracking-wide"
                style={{ color: "var(--text-muted)" }}
              >
                Ingresos fijos
              </h4>
              <span
                data-testid="fixed-incomes-total"
                className="text-base font-bold"
                style={{ color: "var(--income-text)" }}
              >
                +{totalFixedIngresos.toFixed(2)} €
              </span>
            </div>
            {fixedIngresos.map(renderEntryRow)}
          </div>
        )}

        {fixedGastos.length > 0 && (
          <div data-testid="fixed-expenses-section">
            <div className="flex items-center justify-between mb-1">
              <h4
                className="text-xs font-medium uppercase tracking-wide"
                style={{ color: "var(--text-muted)" }}
              >
                Gastos fijos
              </h4>
              <span
                data-testid="fixed-expenses-total"
                className="text-base font-bold"
                style={{ color: "var(--expense-text)" }}
              >
                -{totalFixedGastos.toFixed(2)} €
              </span>
            </div>
            {fixedGastos.map(renderEntryRow)}
          </div>
        )}

        {fixedEntries.length === 0 && !isAdding && (
          <p
            data-testid="fixed-entries-empty"
            className="text-center text-sm py-4"
            style={{ color: "var(--text-faint)" }}
          >
            No hay gastos o ingresos fijos configurados.
          </p>
        )}
      </div>
    </div>
  );
}
