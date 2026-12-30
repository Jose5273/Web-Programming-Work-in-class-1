import { useState } from "react";
import Login from "./components/Login/Login.jsx";
import Menu from "./components/Menu/Menu.jsx";
import Sum from "./components/Sum/Sum.jsx";
import Calculator from "./components/Calculator/Calculator.jsx";
import Api from "./components/Api/Api.jsx";
import Form from "./components/Form/Form.jsx";
import Icon from "./components/Icon.jsx";

function App() {
  const [screen, setScreen] = useState("login");
  const [visited, setVisited] = useState([]);

  function navigate(destination) {
    if (!visited.includes(destination)) setVisited([...visited, destination]);
    setScreen(destination);
  }

  function logout() {
    setVisited([]);
    setScreen("login");
  }

  const brand = (
    <span className="brand">
      <img src="/favicon.svg" alt="" />
      React Studio
    </span>
  );
  if (screen === "login") {
    return <Login brand={brand} onLogin={() => setScreen("menu")} />;
  }

  return (
    <>
      <header>
        <div className="wrap row">
          {brand}
          <button className="quiet" onClick={logout}>
            <Icon name="logout" />
            Log out
          </button>
        </div>
      </header>
      <main className="wrap" key={screen}>
        {screen !== "menu" && (
          <button className="quiet back" onClick={() => setScreen("menu")}>
            <Icon name="back" />
            Dashboard
          </button>
        )}
        {screen === "menu" && <Menu onNavigate={navigate} visited={visited} />}
        {screen === "sum" && <Sum />}
        {screen === "calculator" && <Calculator />}
        {screen === "api" && <Api />}
        {screen === "form" && <Form />}
      </main>
    </>
  );
}

export default App;
