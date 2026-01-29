import Sidebar from "./Sidebar";
import Header from "./Header";
import StatCard from "./StatCard";

import ExpenseForm from "./ExpenseForm";
import ExpenseList from "./Expenselist";
import ExpenseSummary from "./ExpenseSummary";
import ExpenseChart from "./ExpenseChart";

const Dashboard = ({
  expenses,
  filteredExpenses,
  addExpense,
  deleteExpense,
  search,
  setSearch,
}) => {
  const totalExpense = expenses.reduce((s, e) => s + e.amount, 0);

  return (
    <div className="app">
      <Sidebar />

      <main className="main">
        <Header />
        <h1 className="app-title">Personal Expense Tracker</h1>


        {/* STAT CARDS */}
        <div className="cards">
          <StatCard title="Total Expense" value={`₹${totalExpense}`} gradient />
          <StatCard title="Total Items" value={expenses.length} />
          <StatCard title="Categories" value="Food, Travel, Rent" />
        </div>

        {/* EXPENSE TRACKER */}
        <div className="expense-section">
          <ExpenseForm addExpense={addExpense} />

          <ExpenseSummary expenses={expenses} />

          <ExpenseChart expenses={expenses} />

          <input
            type="text"
            placeholder="Search expense..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search"
          />

          <ExpenseList
            expenses={filteredExpenses}
            deleteExpense={deleteExpense}
          />
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
