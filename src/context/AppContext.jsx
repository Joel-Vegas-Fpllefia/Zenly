import {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo,
  useCallback,
} from "react";
import { supabase } from "../lib/supabase.js";

const AppContext = createContext(null);

const getCurrentMonthKey = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
};

// Genera pares [year, month] desde (startYear, startMonth) hasta (endYear, endMonth) inclusive
const generateMonthRange = (startYear, startMonth, endYear, endMonth) => {
  const result = [];
  let y = startYear;
  let m = startMonth;
  while (y < endYear || (y === endYear && m <= endMonth)) {
    result.push([y, m]);
    m++;
    if (m > 12) {
      m = 1;
      y++;
    }
  }
  return result;
};

// Compara si (y1,m1) <= (y2,m2)
const monthLessOrEqual = (y1, m1, y2, m2) => {
  return y1 < y2 || (y1 === y2 && m1 <= m2);
};

export function AppProvider({ children, user }) {
  // --- State ---
  const [transactions, setTransactions] = useState([]); // es_fijo = false, mes específico
  const [fixedEntries, setFixedEntries] = useState([]); // es_fijo = true, con fecha de inicio
  const [categories, setCategories] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState(getCurrentMonthKey);
  const [tipoMovimiento, setTipoMovimiento] = useState([]);
  const [meses, setMeses] = useState([]);
  const [anos, setAnos] = useState([]);
  const [loading, setLoading] = useState(true);

  // --- Cargar tablas auxiliares al inicio ---
  useEffect(() => {
    const loadLookupTables = async () => {
      setLoading(true);
      try {
        const [catRes, tipoRes, mesesRes, anosRes] = await Promise.all([
          supabase.from("categorias").select("*"),
          supabase.from("tipo_movimiento").select("*"),
          supabase.from("meses").select("*"),
          supabase.from("anos").select("*"),
        ]);

        if (catRes.data) {
          setCategories(
            catRes.data.map((c) => ({
              id: c.id_categoria,
              name: c.categoria,
              color: c.color,
            })),
          );
        }
        if (tipoRes.data) setTipoMovimiento(tipoRes.data);
        if (mesesRes.data) setMeses(mesesRes.data);
        if (anosRes.data) setAnos(anosRes.data);
      } catch (err) {
        console.error("Error cargando datos:", err);
      } finally {
        setLoading(false);
      }
    };

    loadLookupTables();
  }, []);

  // --- Cargar entradas fijas (es_fijo = true) una vez ---
  const loadFixedEntries = useCallback(async () => {
    if (!tipoMovimiento.length || !anos.length) return;

    const { data, error } = await supabase
      .from("productos")
      .select("*")
      .eq("id_usuario", user.id_usuario)
      .eq("es_fijo", true);

    if (error) {
      console.error("Error cargando fijos:", error);
      return;
    }

    if (data) {
      setFixedEntries(
        data.map((p) => {
          const tipo = tipoMovimiento.find((t) => t.id_tipo === p.id_tipo);
          const anoObj = anos.find((a) => a.id_ano === p.id_ano);
          return {
            id: p.id_producto,
            type: tipo?.tipo?.toLowerCase() || "gasto",
            amount: parseFloat(p.precio),
            categoryId: p.id_categoria,
            es_fijo: true,
            // Fecha de inicio (mes/año en que se creó el fijo)
            startMonth: p.id_mes,
            startYear: anoObj?.ano || new Date().getFullYear(),
            // Para materializar luego
            id_tipo: p.id_tipo,
          };
        }),
      );
    }
  }, [tipoMovimiento, anos, user]);

  useEffect(() => {
    loadFixedEntries();
  }, [loadFixedEntries]);

  // --- Cargar transacciones NO fijas cuando cambia el mes seleccionado ---
  const loadTransactions = useCallback(async () => {
    if (!meses.length || !anos.length || !tipoMovimiento.length) return;

    const [yearStr, monthStr] = selectedMonth.split("-");
    const yearValue = parseInt(yearStr);
    const monthValue = parseInt(monthStr);

    const anoRecord = anos.find((a) => a.ano === yearValue);
    if (!anoRecord) {
      setTransactions([]);
      return;
    }

    const mesRecord = meses.find((m) => m.id_mes === monthValue);
    if (!mesRecord) {
      setTransactions([]);
      return;
    }

    const { data, error } = await supabase
      .from("productos")
      .select("*")
      .eq("id_usuario", user.id_usuario)
      .eq("id_mes", mesRecord.id_mes)
      .eq("id_ano", anoRecord.id_ano)
      .eq("es_fijo", false);

    if (error) {
      console.error("Error cargando transacciones:", error);
      return;
    }

    if (data) {
      setTransactions(
        data.map((p) => {
          const tipo = tipoMovimiento.find((t) => t.id_tipo === p.id_tipo);
          return {
            id: p.id_producto,
            type: tipo?.tipo?.toLowerCase() || "gasto",
            amount: parseFloat(p.precio),
            categoryId: p.id_categoria,
            date: new Date(yearValue, monthValue - 1, 1).toISOString(),
            es_fijo: false,
          };
        }),
      );
    }
  }, [selectedMonth, meses, anos, tipoMovimiento, user]);

  useEffect(() => {
    loadTransactions();
  }, [loadTransactions]);

  // --- Helper: obtener o crear año ---
  const getOrCreateAno = async (yearValue) => {
    let anoRecord = anos.find((a) => a.ano === yearValue);
    if (anoRecord) return anoRecord;

    const { data, error } = await supabase
      .from("anos")
      .insert({ ano: yearValue })
      .select()
      .single();

    if (error) {
      console.error("Error creando año:", error);
      return null;
    }

    setAnos((prev) => [...prev, data]);
    return data;
  };

  // --- Transacciones normales (es_fijo = false) ---
  const addTransaction = async (tx) => {
    const [yearStr, monthStr] = selectedMonth.split("-");
    const yearValue = parseInt(yearStr);
    const monthValue = parseInt(monthStr);

    const tipoRecord = tipoMovimiento.find(
      (t) => t.tipo.toLowerCase() === tx.type.toLowerCase(),
    );
    if (!tipoRecord) {
      console.error("[addTransaction] Tipo no encontrado:", tx.type);
      return;
    }

    const anoRecord = await getOrCreateAno(yearValue);
    if (!anoRecord) return;

    const mesRecord = meses.find((m) => m.id_mes === monthValue);
    if (!mesRecord) return;

    const insertPayload = {
      id_categoria: tx.categoryId,
      id_mes: mesRecord.id_mes,
      precio: tx.amount,
      id_tipo: tipoRecord.id_tipo,
      id_usuario: user.id_usuario,
      id_ano: anoRecord.id_ano,
      es_fijo: false,
    };

    const { data, error } = await supabase
      .from("productos")
      .insert(insertPayload)
      .select()
      .single();

    if (error) {
      console.error("[addTransaction] Error Supabase:", error);
      return;
    }

    setTransactions((prev) => [
      ...prev,
      {
        id: data.id_producto,
        type: tx.type,
        amount: parseFloat(data.precio),
        categoryId: data.id_categoria,
        date: new Date(yearValue, monthValue - 1, 1).toISOString(),
        es_fijo: false,
      },
    ]);
  };

  const editTransaction = async (id, updates) => {
    const updateData = {};
    if (updates.amount !== undefined) updateData.precio = updates.amount;
    if (updates.categoryId !== undefined)
      updateData.id_categoria = updates.categoryId;

    const { error } = await supabase
      .from("productos")
      .update(updateData)
      .eq("id_producto", id);

    if (error) {
      console.error("Error editando transacción:", error);
      return;
    }

    // Puede ser transacción normal o fija
    setTransactions((prev) =>
      prev.map((tx) => (tx.id === id ? { ...tx, ...updates } : tx)),
    );
    setFixedEntries((prev) =>
      prev.map((e) => (e.id === id ? { ...e, ...updates } : e)),
    );
  };

  const deleteTransaction = async (id) => {
    const { error } = await supabase
      .from("productos")
      .delete()
      .eq("id_producto", id);

    if (error) {
      console.error("Error eliminando transacción:", error);
      return;
    }

    setTransactions((prev) => prev.filter((tx) => tx.id !== id));
    // Si era un fijo mostrado en la tabla, también borrarlo de fijos
    setFixedEntries((prev) => prev.filter((e) => e.id !== id));
  };

  // --- Categorías ---
  const addCategory = async (name, color) => {
    const { data, error } = await supabase
      .from("categorias")
      .insert({ categoria: name, color })
      .select()
      .single();

    if (error) {
      console.error("Error añadiendo categoría:", error);
      return null;
    }

    const newCat = {
      id: data.id_categoria,
      name: data.categoria,
      color: data.color,
    };
    setCategories((prev) => [...prev, newCat]);
    return newCat;
  };

  const getCategoryById = (id) => categories.find((c) => c.id === id);

  // --- Gastos/Ingresos fijos (persistidos en BD con es_fijo = true) ---
  const addFixedEntry = async (entry) => {
    const tipoRecord = tipoMovimiento.find(
      (t) => t.tipo.toLowerCase() === entry.type.toLowerCase(),
    );
    if (!tipoRecord) {
      console.error("[addFixedEntry] Tipo no encontrado:", entry.type);
      return;
    }

    // El mes/año seleccionado es la fecha de inicio del fijo
    const [yearStr, monthStr] = selectedMonth.split("-");
    const yearValue = parseInt(yearStr);
    const monthValue = parseInt(monthStr);

    const anoRecord = await getOrCreateAno(yearValue);
    if (!anoRecord) return;

    const mesRecord = meses.find((m) => m.id_mes === monthValue);
    if (!mesRecord) return;

    const { data, error } = await supabase
      .from("productos")
      .insert({
        id_categoria: entry.categoryId,
        id_mes: mesRecord.id_mes,
        precio: entry.amount,
        id_tipo: tipoRecord.id_tipo,
        id_usuario: user.id_usuario,
        id_ano: anoRecord.id_ano,
        es_fijo: true,
      })
      .select()
      .single();

    if (error) {
      console.error("[addFixedEntry] Error Supabase:", error);
      return;
    }

    setFixedEntries((prev) => [
      ...prev,
      {
        id: data.id_producto,
        type: entry.type,
        amount: parseFloat(data.precio),
        categoryId: data.id_categoria,
        es_fijo: true,
        startMonth: monthValue,
        startYear: yearValue,
        id_tipo: tipoRecord.id_tipo,
      },
    ]);
  };

  const editFixedEntry = async (id, updates) => {
    const updateData = {};
    if (updates.amount !== undefined) updateData.precio = updates.amount;
    if (updates.categoryId !== undefined)
      updateData.id_categoria = updates.categoryId;
    if (updates.type !== undefined) {
      const tipoRecord = tipoMovimiento.find(
        (t) => t.tipo.toLowerCase() === updates.type.toLowerCase(),
      );
      if (tipoRecord) updateData.id_tipo = tipoRecord.id_tipo;
    }

    const { error } = await supabase
      .from("productos")
      .update(updateData)
      .eq("id_producto", id);

    if (error) {
      console.error("Error editando fijo:", error);
      return;
    }

    setFixedEntries((prev) =>
      prev.map((e) => (e.id === id ? { ...e, ...updates } : e)),
    );
  };

  // --- Eliminar fijo: materializa en meses anteriores y borra el fijo ---
  const deleteFixedEntry = async (id) => {
    const entry = fixedEntries.find((e) => e.id === id);
    if (!entry) return;

    const [yearStr, monthStr] = selectedMonth.split("-");
    const selYear = parseInt(yearStr);
    const selMonth = parseInt(monthStr);

    // Calcular el mes anterior al seleccionado (hasta donde materializar)
    let endYear = selYear;
    let endMonth = selMonth - 1;
    if (endMonth < 1) {
      endMonth = 12;
      endYear--;
    }

    // Solo materializar si hay meses anteriores al actual donde el fijo estaba activo
    if (
      monthLessOrEqual(entry.startYear, entry.startMonth, endYear, endMonth)
    ) {
      const monthsToMaterialize = generateMonthRange(
        entry.startYear,
        entry.startMonth,
        endYear,
        endMonth,
      );

      // Preparar inserts en batch
      const inserts = [];
      for (const [y, m] of monthsToMaterialize) {
        const anoRecord = await getOrCreateAno(y);
        if (!anoRecord) continue;

        inserts.push({
          id_categoria: entry.categoryId,
          id_mes: m,
          precio: entry.amount,
          id_tipo: entry.id_tipo,
          id_usuario: user.id_usuario,
          id_ano: anoRecord.id_ano,
          es_fijo: false,
        });
      }

      if (inserts.length > 0) {
        const { error: insertError } = await supabase
          .from("productos")
          .insert(inserts);

        if (insertError) {
          console.error("Error materializando fijo:", insertError);
          return;
        }
      }
    }

    // Borrar el fijo original
    const { error } = await supabase
      .from("productos")
      .delete()
      .eq("id_producto", id);

    if (error) {
      console.error("Error eliminando fijo:", error);
      return;
    }

    setFixedEntries((prev) => prev.filter((e) => e.id !== id));

    // Recargar transacciones del mes actual por si se materializó algo para este mes
    await loadTransactions();
  };

  // --- Datos filtrados: transacciones del mes + fijos cuyo inicio <= mes seleccionado ---
  const selectedYear = parseInt(selectedMonth.split("-")[0]);
  const selectedMonthNum = parseInt(selectedMonth.split("-")[1]);

  const activeFixedEntries = useMemo(
    () =>
      fixedEntries.filter((e) =>
        monthLessOrEqual(
          e.startYear,
          e.startMonth,
          selectedYear,
          selectedMonthNum,
        ),
      ),
    [fixedEntries, selectedYear, selectedMonthNum],
  );

  const filteredTransactions = useMemo(
    () => [...transactions, ...activeFixedEntries],
    [transactions, activeFixedEntries],
  );

  const totals = useMemo(() => {
    const ingresos = filteredTransactions
      .filter((tx) => tx.type === "ingreso")
      .reduce((sum, tx) => sum + tx.amount, 0);
    const gastos = filteredTransactions
      .filter((tx) => tx.type === "gasto")
      .reduce((sum, tx) => sum + tx.amount, 0);
    return { ingresos, gastos, balance: ingresos - gastos };
  }, [filteredTransactions]);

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
    loading,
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
    fixedEntries: activeFixedEntries,
    addFixedEntry,
    editFixedEntry,
    deleteFixedEntry,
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
