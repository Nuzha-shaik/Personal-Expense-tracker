import { useEffect, useState } from "react";
import Dashboard from "./components/Dashboard";
import "./App.css";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [search, setSearch] = useState("");

  /* Load from localStorage */
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("expenses"));
    if (saved) setExpenses(saved);
  }, []);

  /* Save to localStorage */
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (expense) => {
    setExpenses((prev) => [...prev, expense]);
  };

  const deleteExpense = (id) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  };

  const filteredExpenses = expenses.filter((exp) =>
    exp.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Dashboard
      expenses={expenses}
      filteredExpenses={filteredExpenses}
      addExpense={addExpense}
      deleteExpense={deleteExpense}
      search={search}
      setSearch={setSearch}
    />
  );
}

export default App;
