import { useState } from "react";
import { useApp } from "../../context/AppContext.jsx";
import EditTransactionModal from "../Modals/EditTransactionModal.jsx";

export default function TransactionsTable() {
  const { filteredTransactions, deleteTransaction, getCategoryById } = useApp();
  const [editingTx, setEditingTx] = useState(null);

  const sorted = [...filteredTransactions].sort((a, b) => b.id - a.id);

  const handleDelete = (tx) => {
    if (window.confirm("¿Seguro que quieres eliminar este movimiento?")) {
      deleteTransaction(tx.id);
    }
  };

  return (
    <div
      data-testid="transactions-table"
      className="glass-card rounded-2xl overflow-hidden"
    >
      <div
        className="px-5 py-4"
        style={{ borderBottom: "1px solid var(--border-primary)" }}
      >
        <h3
          className="text-sm font-semibold"
          style={{ color: "var(--text-secondary)" }}
        >
          Movimientos del mes
        </h3>
      </div>

      {sorted.length === 0 ? (
        <div
          data-testid="transactions-table-empty"
          className="px-5 py-12 text-center text-sm"
          style={{ color: "var(--text-muted)" }}
        >
          No hay movimientos para este mes. Añade ingresos o gastos para
          empezar.
        </div>
      ) : (
        <>
          {/* DESKTOP */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr
                  className="text-xs uppercase tracking-wide"
                  style={{
                    background: "var(--bg-badge)",
                    color: "var(--text-muted)",
                  }}
                >
                  <th
                    data-testid="table-header-type"
                    className="px-5 py-3 text-left font-medium"
                  >
                    Tipo
                  </th>
                  <th
                    data-testid="table-header-category"
                    className="px-5 py-3 text-left font-medium"
                  >
                    Categoría
                  </th>
                  <th
                    data-testid="table-header-amount"
                    className="px-5 py-3 text-right font-medium"
                  >
                    Importe
                  </th>
                  <th
                    data-testid="table-header-actions"
                    className="px-5 py-3 text-center font-medium"
                  >
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody data-testid="transactions-tbody">
                {sorted.map((tx, index) => {
                  const cat = getCategoryById(tx.categoryId);
                  const isIngreso = tx.type === "ingreso";
                  return (
                    <tr
                      key={tx.id}
                      data-testid={`transaction-row-${index}`}
                      className="transition-colors"
                      style={{ borderTop: "1px solid var(--border-primary)" }}
                    >
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-1.5">
                          <span
                            data-testid={`transaction-type-${index}`}
                            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                            style={{
                              background: isIngreso
                                ? "var(--income-bg)"
                                : "var(--expense-bg)",
                              color: isIngreso
                                ? "var(--income-text)"
                                : "var(--expense-text)",
                            }}
                          >
                            {isIngreso ? "Ingreso" : "Gasto"}
                          </span>
                          {tx.es_fijo && (
                            <span
                              className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold"
                              style={{
                                background: "rgba(139, 92, 246, 0.12)",
                                color: "#a78bfa",
                              }}
                            >
                              Fijo
                            </span>
                          )}
                        </div>
                      </td>
                      <td
                        data-testid={`transaction-category-${index}`}
                        className="px-5 py-3.5"
                      >
                        <div className="flex items-center gap-2">
                          <div
                            className="w-2.5 h-2.5 rounded-full shrink-0"
                            style={{
                              backgroundColor: cat?.color || "#6b7280",
                              boxShadow: `0 0 6px ${cat?.color || "#6b7280"}44`,
                            }}
                          />
                          <span
                            className="font-medium"
                            style={{ color: "var(--text-primary)" }}
                          >
                            {cat?.name || "Sin categoría"}
                          </span>
                        </div>
                      </td>
                      <td
                        data-testid={`transaction-amount-${index}`}
                        className="px-5 py-3.5 text-right font-bold tabular-nums"
                        style={{
                          color: isIngreso
                            ? "var(--income-text)"
                            : "var(--expense-text)",
                        }}
                      >
                        {isIngreso ? "+" : "-"}
                        {tx.amount.toFixed(2)} €
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center justify-center gap-1">
                          <button
                            data-testid={`transaction-edit-${index}`}
                            onClick={() => setEditingTx(tx)}
                            className="p-1.5 rounded-lg transition-colors cursor-pointer"
                            style={{ color: "var(--text-muted)" }}
                            title="Editar"
                          >
                            ✏️
                          </button>
                          <button
                            data-testid={`transaction-delete-${index}`}
                            onClick={() => handleDelete(tx)}
                            className="p-1.5 rounded-lg transition-colors cursor-pointer"
                            style={{ color: "var(--text-muted)" }}
                            title="Eliminar"
                          >
                            🗑️
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* MOBILE */}
          <div className="md:hidden" data-testid="transactions-cards">
            {sorted.map((tx, index) => {
              const cat = getCategoryById(tx.categoryId);
              const isIngreso = tx.type === "ingreso";
              return (
                <div
                  key={tx.id}
                  data-testid={`transaction-card-${index}`}
                  className="px-4 py-3"
                  style={{
                    borderTop:
                      index > 0 ? "1px solid var(--border-primary)" : "none",
                  }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: cat?.color || "#6b7280" }}
                        />
                        <p
                          data-testid={`transaction-card-category-${index}`}
                          className="text-sm font-medium truncate"
                          style={{ color: "var(--text-primary)" }}
                        >
                          {cat?.name || "Sin categoría"}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                        <span
                          data-testid={`transaction-card-type-${index}`}
                          className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium"
                          style={{
                            background: isIngreso
                              ? "var(--income-bg)"
                              : "var(--expense-bg)",
                            color: isIngreso
                              ? "var(--income-text)"
                              : "var(--expense-text)",
                          }}
                        >
                          {isIngreso ? "Ingreso" : "Gasto"}
                        </span>
                        {tx.es_fijo && (
                          <span
                            className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold"
                            style={{
                              background: "rgba(139, 92, 246, 0.12)",
                              color: "#a78bfa",
                            }}
                          >
                            Fijo
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        data-testid={`transaction-card-amount-${index}`}
                        className="text-sm font-bold tabular-nums"
                        style={{
                          color: isIngreso
                            ? "var(--income-text)"
                            : "var(--expense-text)",
                        }}
                      >
                        {isIngreso ? "+" : "-"}
                        {tx.amount.toFixed(2)} €
                      </span>
                      <button
                        data-testid={`transaction-card-edit-${index}`}
                        onClick={() => setEditingTx(tx)}
                        className="p-1.5 rounded-lg cursor-pointer"
                        style={{ color: "var(--text-muted)" }}
                      >
                        ✏️
                      </button>
                      <button
                        data-testid={`transaction-card-delete-${index}`}
                        onClick={() => handleDelete(tx)}
                        className="p-1.5 rounded-lg cursor-pointer"
                        style={{ color: "var(--text-muted)" }}
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {editingTx && (
        <EditTransactionModal
          isOpen={!!editingTx}
          onClose={() => setEditingTx(null)}
          transaction={editingTx}
        />
      )}
    </div>
  );
}
