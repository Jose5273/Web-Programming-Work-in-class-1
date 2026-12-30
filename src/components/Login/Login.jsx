import { useState } from "react";
import Icon from "../Icon.jsx";
import ReactAtom from "./ReactAtom.jsx";
import "./Login.css";

export default function Login({ brand, onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError("Enter your username and password.");
    } else if (username.trim() === "admin" && password === "1234") {
      onLogin();
    } else {
      setError("Incorrect username or password. Try the demo account below.");
    }
  }

  return (
    <main className="login-page">
      <div className="login-shell">
        <div className="login-art">
          {brand}
          <ReactAtom />
          <div>
            <span className="eyebrow">React JS exercises</span>
            <h2>Your practice space.</h2>
          </div>
        </div>
        <form
          className="login-panel"
          onSubmit={handleSubmit}
          onChange={() => setError("")}
        >
          <div>
            <h1>Welcome back</h1>
            <p>Sign in to your dashboard.</p>
          </div>
          <div className="field">
            <label htmlFor="username">Username</label>
            <div className="with-icon">
              <Icon name="user" />
              <input
                id="username"
                autoComplete="username"
                placeholder="Enter your username"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
              />
            </div>
          </div>
          <div className="field">
            <label htmlFor="password">Password</label>
            <div className="with-icon">
              <Icon name="lock" />
              <input
                id="password"
                type={visible ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
              <button
                className="quiet"
                type="button"
                aria-label={visible ? "Hide password" : "Show password"}
                aria-pressed={visible}
                onClick={() => setVisible(!visible)}
              >
                <Icon name="eye" />
              </button>
            </div>
          </div>
          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}
          <button className="primary">
            Sign in <Icon name="arrow" />
          </button>
          <div className="demo row">
            <div>
              Demo account
              <p>
                admin <span> / </span> 1234
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setUsername("admin");
                setPassword("1234");
                setError("");
              }}
            >
              Autofill
            </button>
          </div>
        </form>
      </div>
      <footer className="credits">
        <span>Universidad Central del Ecuador · Web Programming</span>
        José Cuadro · David Lemache · Darwin Topanta
      </footer>
    </main>
  );
}
