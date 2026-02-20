import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useApp } from "../../context/AppContext.jsx";

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div
      className="rounded-xl px-4 py-2.5 text-sm"
      style={{
        background: "var(--bg-card-solid)",
        border: "1px solid var(--border-primary)",
        boxShadow: "var(--shadow-card)",
      }}
    >
      <p className="font-medium" style={{ color: "var(--text-secondary)" }}>{label}</p>
      <p className="font-bold" style={{ color: "var(--text-primary)" }}>{payload[0].value.toFixed(2)} €</p>
    </div>
  );
};

export default function IncomeExpenseChart() {
  const { totals } = useApp();

  const data = [
    { name: "Ingresos", cantidad: totals.ingresos, fill: "url(#greenGrad)" },
    { name: "Gastos", cantidad: totals.gastos, fill: "url(#redGrad)" },
  ];

  return (
    <div
      data-testid="chart-income-expense"
      className="glass-card rounded-2xl p-5"
    >
      <h3 className="text-sm font-semibold mb-4" style={{ color: "var(--text-secondary)" }}>
        Ingresos vs Gastos
      </h3>

      {totals.ingresos === 0 && totals.gastos === 0 ? (
        <div
          data-testid="chart-income-expense-empty"
          className="h-[250px] flex items-center justify-center text-sm"
          style={{ color: "var(--text-muted)" }}
        >
          No hay datos para este mes
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={data} barCategoryGap="30%">
            <defs>
              <linearGradient id="greenGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#34d399" />
                <stop offset="100%" stopColor="#059669" />
              </linearGradient>
              <linearGradient id="redGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f87171" />
                <stop offset="100%" stopColor="#dc2626" />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" />
            <XAxis dataKey="name" tick={{ fontSize: 13, fill: "var(--chart-axis-label)" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: "var(--chart-axis)" }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: "var(--chart-cursor)" }} />
            <Bar dataKey="cantidad" radius={[10, 10, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
