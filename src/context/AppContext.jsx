import { createContext, useContext, useState, useMemo } from "react";
import {
  DEFAULT_CATEGORIES,
  SAMPLE_FIXED_ENTRIES,
  SAMPLE_TRANSACTIONS,
} from "../data/defaultData.js";

const AppContext = createContext(null);

// Helpers
const generateId = () => crypto.randomUUID();

const getMonthKey = (date) => {
  const d = new Date(date);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
};

const getCurrentMonthKey = () => getMonthKey(new Date());

export function AppProvider({ children, user }) {
  // --- State ---
  const [transactions, setTransactions] = useState(SAMPLE_TRANSACTIONS);
  const [categories, setCategories] = useState(DEFAULT_CATEGORIES);
  const [fixedEntries, setFixedEntries] = useState(SAMPLE_FIXED_ENTRIES);
  const [selectedMonth, setSelectedMonth] = useState(getCurrentMonthKey);

  // --- Transacciones ---
  const addTransaction = (tx) => {
    setTransactions((prev) => [
      ...prev,
      {
        ...tx,
        id: generateId(),
        date: tx.date || new Date().toISOString(),
      },
    ]);
  };

  const editTransaction = (id, updates) => {
    setTransactions((prev) =>
      prev.map((tx) => (tx.id === id ? { ...tx, ...updates } : tx))
    );
  };

  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((tx) => tx.id !== id));
  };

  // --- Categorías ---
  const addCategory = (name, color) => {
    const newCat = { id: generateId(), name, color };
    setCategories((prev) => [...prev, newCat]);
    return newCat;
  };

  const getCategoryById = (id) => categories.find((c) => c.id === id);

  // --- Gastos/Ingresos fijos ---
  const addFixedEntry = (entry) => {
    setFixedEntries((prev) => [...prev, { ...entry, id: generateId() }]);
  };

  const editFixedEntry = (id, updates) => {
    setFixedEntries((prev) =>
      prev.map((e) => (e.id === id ? { ...e, ...updates } : e))
    );
  };

  const deleteFixedEntry = (id) => {
    setFixedEntries((prev) => prev.filter((e) => e.id !== id));
  };

  const applyFixedEntries = () => {
    const now = new Date().toISOString();
    const newTxs = fixedEntries.map((fe) => ({
      id: generateId(),
      type: fe.type,
      amount: fe.amount,
      concept: fe.concept,
      categoryId: fe.categoryId,
      date: now,
      fromFixed: true,
    }));
    setTransactions((prev) => [...prev, ...newTxs]);
  };

  // --- Datos filtrados por mes ---
  const filteredTransactions = useMemo(() => {
    return transactions.filter((tx) => getMonthKey(tx.date) === selectedMonth);
  }, [transactions, selectedMonth]);

  const totals = useMemo(() => {
    const ingresos = filteredTransactions
      .filter((tx) => tx.type === "ingreso")
      .reduce((sum, tx) => sum + tx.amount, 0);
    const gastos = filteredTransactions
      .filter((tx) => tx.type === "gasto")
      .reduce((sum, tx) => sum + tx.amount, 0);
    return { ingresos, gastos, balance: ingresos - gastos };
  }, [filteredTransactions]);

  // Datos para gráfica de gastos por categoría
  const expensesByCategory = useMemo(() => {
    const map = {};
    filteredTransactions
      .filter((tx) => tx.type === "gasto")
      .forEach((tx) => {
        const cat = getCategoryById(tx.categoryId);
        const name = cat?.name || "Sin categoría";
        const color = cat?.color || "#6b7280";
        if (!map[name]) map[name] = { name, value: 0, color };
        map[name].value += tx.amount;
      });
    return Object.values(map);
  }, [filteredTransactions, categories]);

  const value = {
    user,
    // Transacciones
    transactions,
    filteredTransactions,
    addTransaction,
    editTransaction,
    deleteTransaction,
    // Categorías
    categories,
    addCategory,
    getCategoryById,
    // Fijos
    fixedEntries,
    addFixedEntry,
    editFixedEntry,
    deleteFixedEntry,
    applyFixedEntries,
    // Filtro
    selectedMonth,
    setSelectedMonth,
    // Datos calculados
    totals,
    expensesByCategory,
    // Helpers
    getCurrentMonthKey,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
}
