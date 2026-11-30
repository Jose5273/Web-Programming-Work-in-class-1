import "./Menu.css";

function Menu({ onNavigate, onLogout }) {
  return (
    <div className="menu-page">
      <div className="menu-panel">
        <h2>Menu</h2>
        {/* Four features: 2 x 2 grid on wide screens, one column on phones */}
        <div className="menu-grid">
          <button onClick={() => onNavigate("sum")}>Sum</button>
          <button onClick={() => onNavigate("calculator")}>Calculator</button>
          <button onClick={() => onNavigate("api")}>API</button>
          <button onClick={() => onNavigate("form")}>Form</button>
        </div>
        <button className="menu-logout" onClick={() => onLogout()}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default Menu;
