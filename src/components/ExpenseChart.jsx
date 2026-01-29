import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const ExpenseChart = ({ expenses }) => {
  if (expenses.length === 0) return null;

  // Prepare category-wise data
  const data = Object.values(
    expenses.reduce((acc, exp) => {
      acc[exp.category] = acc[exp.category] || {
        category: exp.category,
        amount: 0,
      };
      acc[exp.category].amount += exp.amount;
      return acc;
    }, {})
  );

  return (
    <div style={{ width: "100%", height: 320, marginTop: "20px" }}>
      {/* Chart Title */}
      <h3 style={{ marginBottom: "10px", opacity: 0.8 }}>
        Category-wise Expense Chart
      </h3>

      <ResponsiveContainer>
        <BarChart data={data}>
          <XAxis dataKey="category" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="amount" fill="#2dd4bf" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ExpenseChart;
