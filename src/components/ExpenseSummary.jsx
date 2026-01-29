const ExpenseSummary = ({ expenses }) => {
  const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  const categoryTotals = expenses.reduce((acc, exp) => {
    acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
    return acc;
  }, {});

  return (
    <div>
      <h2>Total Expense: ₹{total}</h2>

      {Object.keys(categoryTotals).map((cat) => (
        <p key={cat}>
          {cat}: ₹{categoryTotals[cat]}
        </p>
      ))}
    </div>
  );
};

export default ExpenseSummary;
