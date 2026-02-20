import { useState } from "react";
import { useApp } from "../../context/AppContext.jsx";
import { useTheme } from "../../context/ThemeContext.jsx";
import MonthFilter from "./MonthFilter.jsx";
import IncomeExpenseChart from "../Charts/IncomeExpenseChart.jsx";
import ExpenseByCategoryChart from "../Charts/ExpenseByCategoryChart.jsx";
import IncomeModal from "../Modals/IncomeModal.jsx";
import ExpenseModal from "../Modals/ExpenseModal.jsx";
import CategoryModal from "../Modals/CategoryModal.jsx";
import TransactionsTable from "../Table/TransactionsTable.jsx";
import FixedEntries from "../FixedEntries/FixedEntries.jsx";

export default function Dashboard() {
  const { user, totals } = useApp();
  const { isDark } = useTheme();

  const [showIncomeModal, setShowIncomeModal] = useState(false);
  const [showExpenseModal, setShowExpenseModal] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);

  return (
    <div data-testid="dashboard" className="min-h-screen theme-transition" style={{ background: "var(--bg-primary)" }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Bienvenida + Filtro */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 data-testid="dashboard-welcome" className="text-xl font-bold tracking-tight" style={{ color: "var(--text-primary)" }}>
              Bienvenido a tu gestor de gastos, {user.name} 👋
            </h1>
            <p data-testid="dashboard-balance" className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>
              Balance del mes:{" "}
              <span
                data-testid="dashboard-balance-value"
                className="font-bold text-base"
                style={{ color: totals.balance >= 0 ? "var(--income-text)" : "var(--expense-text)" }}
              >
                {totals.balance >= 0 ? "+" : ""}
                {totals.balance.toFixed(2)} €
              </span>
            </p>
          </div>
          <MonthFilter />
        </div>

        {/* Botones de acción — solo desktop */}
        <div data-testid="action-buttons" className="hidden sm:flex flex-wrap gap-3">
          <button
            data-testid="btn-add-income"
            onClick={() => setShowIncomeModal(true)}
            className="px-5 py-2.5 text-white text-sm font-semibold rounded-xl transition-all duration-200 cursor-pointer glow-emerald"
            style={{ background: "linear-gradient(135deg, #34d399, #059669)" }}
          >
            + Añadir ingreso
          </button>
          <button
            data-testid="btn-add-expense"
            onClick={() => setShowExpenseModal(true)}
            className="px-5 py-2.5 text-white text-sm font-semibold rounded-xl transition-all duration-200 cursor-pointer glow-red"
            style={{ background: "linear-gradient(135deg, #f87171, #dc2626)" }}
          >
            + Añadir gasto
          </button>
          <button
            data-testid="btn-add-category"
            onClick={() => setShowCategoryModal(true)}
            className="px-5 py-2.5 text-white text-sm font-semibold rounded-xl transition-all duration-200 cursor-pointer glow-violet"
            style={{ background: "linear-gradient(135deg, #a78bfa, #7c3aed)" }}
          >
            + Añadir categoría
          </button>
        </div>

        {/* Gráficas */}
        <div data-testid="charts-section" className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <IncomeExpenseChart />
          <ExpenseByCategoryChart />
        </div>

        {/* Gastos/Ingresos fijos */}
        <FixedEntries />

        {/* Tabla de movimientos */}
        <TransactionsTable />

        {/* Spacer bottom bar mobile */}
        <div className="h-24 sm:hidden" />
      </div>

      {/* ========== BOTTOM BAR — solo mobile ========== */}
      <div
        data-testid="mobile-bottom-bar"
        className="sm:hidden fixed bottom-0 left-0 right-0 z-50"
        style={{
          background: isDark ? "rgba(15, 17, 23, 0.92)" : "rgba(255, 255, 255, 0.92)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderTop: "1px solid var(--border-primary)",
          paddingBottom: "env(safe-area-inset-bottom)",
        }}
      >
        <div className="grid grid-cols-3 gap-2 px-3 py-2.5">
          <button
            data-testid="bottombar-income"
            onClick={() => setShowIncomeModal(true)}
            className="flex flex-col items-center gap-1 py-2 rounded-xl transition-colors cursor-pointer active:scale-95"
            style={{ background: "var(--income-bg)" }}
          >
            <span
              className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold"
              style={{ background: "linear-gradient(135deg, #34d399, #059669)" }}
            >
              +
            </span>
            <span className="text-[11px] font-semibold" style={{ color: "var(--income-text)" }}>Ingreso</span>
          </button>

          <button
            data-testid="bottombar-expense"
            onClick={() => setShowExpenseModal(true)}
            className="flex flex-col items-center gap-1 py-2 rounded-xl transition-colors cursor-pointer active:scale-95"
            style={{ background: "var(--expense-bg)" }}
          >
            <span
              className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold"
              style={{ background: "linear-gradient(135deg, #f87171, #dc2626)" }}
            >
              −
            </span>
            <span className="text-[11px] font-semibold" style={{ color: "var(--expense-text)" }}>Gasto</span>
          </button>

          <button
            data-testid="bottombar-category"
            onClick={() => setShowCategoryModal(true)}
            className="flex flex-col items-center gap-1 py-2 rounded-xl transition-colors cursor-pointer active:scale-95"
            style={{ background: isDark ? "rgba(167,139,250,0.1)" : "rgba(139,92,246,0.08)" }}
          >
            <span
              className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold"
              style={{ background: "linear-gradient(135deg, #a78bfa, #7c3aed)" }}
            >
              #
            </span>
            <span className="text-[11px] font-semibold" style={{ color: isDark ? "#c4b5fd" : "#7c3aed" }}>Categoría</span>
          </button>
        </div>
      </div>

      {/* Modales */}
      <IncomeModal
        isOpen={showIncomeModal}
        onClose={() => setShowIncomeModal(false)}
      />
      <ExpenseModal
        isOpen={showExpenseModal}
        onClose={() => setShowExpenseModal(false)}
      />
      <CategoryModal
        isOpen={showCategoryModal}
        onClose={() => setShowCategoryModal(false)}
      />
    </div>
  );
}
