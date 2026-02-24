import { useState } from "react";
import Modal from "../UI/Modal.jsx";
import { useApp } from "../../context/AppContext.jsx";

export default function ExpenseModal({ isOpen, onClose }) {
  const { categories, addTransaction, addFixedEntry } = useApp();

  const [amount, setAmount] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [esFijo, setEsFijo] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!amount || !categoryId) return;

    setSaving(true);
    if (esFijo) {
      await addFixedEntry({
        type: "gasto",
        amount: parseFloat(amount),
        categoryId: parseInt(categoryId),
      });
    } else {
      await addTransaction({
        type: "gasto",
        amount: parseFloat(amount),
        categoryId: parseInt(categoryId),
      });
    }

    setAmount("");
    setCategoryId("");
    setEsFijo(false);
    setSaving(false);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Añadir Gasto">
      <form
        data-testid="expense-form"
        onSubmit={handleSubmit}
        className="space-y-4"
      >
        <div>
          <label
            className="block text-sm font-medium mb-1.5"
            style={{ color: "var(--text-secondary)" }}
          >
            Cantidad (€)
          </label>
          <input
            data-testid="expense-amount"
            type="number"
            step="0.01"
            min="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="input-dark w-full px-4 py-3 rounded-xl text-sm"
            placeholder="0.00"
            autoFocus
          />
        </div>
        <div>
          <label
            className="block text-sm font-medium mb-1.5"
            style={{ color: "var(--text-secondary)" }}
          >
            Categoría
          </label>
          <select
            data-testid="expense-category"
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="select-dark w-full px-4 py-3 rounded-xl text-sm"
          >
            <option value="">Seleccionar categoría</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="flex items-center gap-3 cursor-pointer select-none py-1">
            <input
              data-testid="expense-fixed"
              type="checkbox"
              checked={esFijo}
              onChange={(e) => setEsFijo(e.target.checked)}
              className="w-4 h-4 rounded accent-emerald-500 cursor-pointer"
            />
            <span
              className="text-sm font-medium"
              style={{ color: "var(--text-secondary)" }}
            >
              Marcar como gasto fijo
            </span>
          </label>
          <p
            className="text-xs mt-0.5 ml-7"
            style={{ color: "var(--text-faint)" }}
          >
            Se aplicará automáticamente en todos los meses
          </p>
        </div>
        <div className="flex gap-3 pt-2">
          <button
            data-testid="expense-cancel"
            type="button"
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl transition-colors cursor-pointer text-sm font-medium"
            style={{
              background: "var(--bg-subtle)",
              border: "1px solid var(--border-primary)",
              color: "var(--text-muted)",
            }}
          >
            Cancelar
          </button>
          <button
            data-testid="expense-submit"
            type="submit"
            disabled={saving}
            className="flex-1 py-2.5 text-white rounded-xl transition-all cursor-pointer text-sm font-semibold glow-red disabled:opacity-60"
            style={{ background: "linear-gradient(135deg, #f87171, #dc2626)" }}
          >
            {saving ? "Guardando..." : "Añadir gasto"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
