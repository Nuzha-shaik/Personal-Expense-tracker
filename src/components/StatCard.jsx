const StatCard = ({ title, value, gradient }) => {
  return (
    <div className={`stat-card ${gradient ? "gradient" : ""}`}>
      <p>{title}</p>
      <h2>{value}</h2>
    </div>
  );
};

export default StatCard;
