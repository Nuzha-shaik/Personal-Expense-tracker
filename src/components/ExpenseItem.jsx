const ExpenseItem = ({ expense, deleteExpense }) => {
  return (
    <li>
      <div>
        <strong>{expense.title}</strong>
        <div style={{ fontSize: "12px", color: "#666" }}>
          {expense.date} • {expense.category}
        </div>
      </div>

      <div>
        ₹{expense.amount}
        <button onClick={() => deleteExpense(expense.id)}> ❌</button>
      </div>
    </li>
  );
};

export default ExpenseItem;
