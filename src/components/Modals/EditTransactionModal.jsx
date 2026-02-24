import { useState, useEffect } from "react";
import Modal from "../UI/Modal.jsx";
import { useApp } from "../../context/AppContext.jsx";

export default function EditTransactionModal({ isOpen, onClose, transaction }) {
  const { categories, editTransaction } = useApp();

  const [amount, setAmount] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (transaction) {
      setAmount(transaction.amount);
      setCategoryId(transaction.categoryId);
    }
  }, [transaction]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!amount || !categoryId) return;

    setSaving(true);
    await editTransaction(transaction.id, {
      amount: parseFloat(amount),
      categoryId: parseInt(categoryId),
    });
    setSaving(false);
    onClose();
  };

  if (!transaction) return null;

  const isIngreso = transaction.type === "ingreso";

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Editar ${isIngreso ? "Ingreso" : "Gasto"}`}
    >
      <form
        data-testid="edit-transaction-form"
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
            data-testid="edit-transaction-amount"
            type="number"
            step="0.01"
            min="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="input-dark w-full px-4 py-3 rounded-xl text-sm"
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
            data-testid="edit-transaction-category"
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
        <div className="flex gap-3 pt-2">
          <button
            data-testid="edit-transaction-cancel"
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
            data-testid="edit-transaction-submit"
            type="submit"
            disabled={saving}
            className={`flex-1 py-2.5 text-white rounded-xl transition-all cursor-pointer text-sm font-semibold disabled:opacity-60 ${isIngreso ? "glow-emerald" : "glow-red"}`}
            style={{
              background: isIngreso
                ? "linear-gradient(135deg, #34d399, #059669)"
                : "linear-gradient(135deg, #f87171, #dc2626)",
            }}
          >
            {saving ? "Guardando..." : "Guardar cambios"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
