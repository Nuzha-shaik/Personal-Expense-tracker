const Sidebar = () => {
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ];

  return (
    <aside className="sidebar">
      <h2 className="logo">PF</h2>

      <ul className="month-list">
        {months.map((month) => (
          <li key={month}>{month}</li>
        ))}
      </ul>
    </aside>
  );
};

export default Sidebar;
