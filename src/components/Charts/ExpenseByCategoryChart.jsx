import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { useApp } from "../../context/AppContext.jsx";

const CustomTooltip = ({ active, payload }) => {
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
      <p className="font-medium" style={{ color: "var(--text-secondary)" }}>{payload[0].name}</p>
      <p className="font-bold" style={{ color: "var(--text-primary)" }}>{payload[0].value.toFixed(2)} €</p>
    </div>
  );
};

export default function ExpenseByCategoryChart() {
  const { expensesByCategory } = useApp();

  return (
    <div
      data-testid="chart-expenses-category"
      className="glass-card rounded-2xl p-5"
    >
      <h3 className="text-sm font-semibold mb-4" style={{ color: "var(--text-secondary)" }}>
        Gastos por categoría
      </h3>

      {expensesByCategory.length === 0 ? (
        <div
          data-testid="chart-expenses-category-empty"
          className="h-[250px] flex items-center justify-center text-sm"
          style={{ color: "var(--text-muted)" }}
        >
          No hay gastos para este mes
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie
              data={expensesByCategory}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={90}
              paddingAngle={3}
              dataKey="value"
              nameKey="name"
              stroke="none"
            >
              {expensesByCategory.map((entry, index) => (
                <Cell key={index} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ fontSize: "12px" }}
              formatter={(value) => <span style={{ color: "var(--text-tertiary)" }}>{value}</span>}
            />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
