import { useApp } from "../../context/AppContext.jsx";

const MONTH_NAMES = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
];

export default function MonthFilter() {
  const { selectedMonth, setSelectedMonth } = useApp();

  const [year, month] = selectedMonth.split("-").map(Number);

  const goToPrevMonth = () => {
    const d = new Date(year, month - 2, 1);
    setSelectedMonth(
      `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`
    );
  };

  const goToNextMonth = () => {
    const d = new Date(year, month, 1);
    setSelectedMonth(
      `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`
    );
  };

  const goToCurrentMonth = () => {
    const now = new Date();
    setSelectedMonth(
      `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`
    );
  };

  return (
    <div data-testid="month-filter" className="flex items-center gap-2 w-full sm:w-auto">
      <button
        data-testid="month-filter-prev"
        onClick={goToPrevMonth}
        className="w-9 h-9 flex items-center justify-center rounded-xl transition-colors cursor-pointer"
        style={{ background: "var(--bg-subtle)", color: "var(--text-muted)" }}
      >
        ◀
      </button>

      <button
        data-testid="month-filter-current"
        onClick={goToCurrentMonth}
        className="flex-1 sm:flex-none px-5 py-2 rounded-xl transition-colors font-semibold text-center cursor-pointer text-sm sm:min-w-[180px]"
        style={{ background: "var(--bg-subtle)", border: "1px solid var(--border-primary)", color: "var(--text-secondary)" }}
      >
        {MONTH_NAMES[month - 1]} {year}
      </button>

      <button
        data-testid="month-filter-next"
        onClick={goToNextMonth}
        className="w-9 h-9 flex items-center justify-center rounded-xl transition-colors cursor-pointer"
        style={{ background: "var(--bg-subtle)", color: "var(--text-muted)" }}
      >
        ▶
      </button>
    </div>
  );
}
