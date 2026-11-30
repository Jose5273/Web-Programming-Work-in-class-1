import { useState } from "react";
import "./Login.css";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    // Validate empty fields
    if (username.trim() === "" || password.trim() === "") {
      setError("Username and password are required");
      return;
    }

    // Validate demo credentials
    if (username === "admin" && password === "1234") {
      setError("");
      onLogin();
    } else {
      setError("Incorrect username or password");
    }
  }

  return (
    <div className="login-page">
      <form className="login-panel" onSubmit={handleSubmit}>
        <h2>Login</h2>
        <div className="login-field">
          <label htmlFor="login-username">Username</label>
          <input
            id="login-username"
            type="text"
            placeholder="username"
            autoComplete="off"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
          />
        </div>
        <div className="login-field">
          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            type="password"
            placeholder="password"
            autoComplete="off"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </div>
        {error !== "" && (
          <p className="login-error" role="alert">
            {error}
          </p>
        )}
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
