const Header = () => {
  return (
    <header className="header">
      <div>
        <p className="header-title">Available Balance</p>
        <h1 className="header-balance">₹10000</h1>
      </div>

      <div className="profile">
        <span>{new Date().toDateString()}</span>
        
      </div>
    </header>
  );
};

export default Header;
