import { useState } from "react";
import "./Sum.css";

function Sum() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    // First, check that both fields have a value.
    if (num1.trim() === "" || num2.trim() === "") {
      setError("Both numbers are required.");
      setResult("");
      return;
    }

    // Convert the input text to numbers and reject values JavaScript cannot use.
    const first = Number(num1);
    const second = Number(num2);
    if (!Number.isFinite(first) || !Number.isFinite(second)) {
      setError("Both numbers must be valid, finite numbers.");
      setResult("");
      return;
    }

    const total = first + second;
    if (!Number.isFinite(total)) {
      setError("The result is too large to display.");
      setResult("");
      return;
    }

    setResult(Number.isInteger(total) ? total : Number(total.toPrecision(15)));
    setError("");
  }

  return (
    <div className="sum-panel panel">
      <h1>Sum</h1>
      <p>Add two numbers, including decimals and negative values.</p>
      <form className="sum-form" onSubmit={handleSubmit} noValidate>
        <div className="sum-inputs">
          <div className="field">
            <label htmlFor="first">First number</label>
            <input
              type="number"
              step="any"
              inputMode="decimal"
              placeholder="0"
              id="first"
              value={num1}
              onChange={(event) => {
                setNum1(event.target.value);
                setResult("");
                setError("");
              }}
            />
          </div>
          <span>+</span>
          <div className="field">
            <label htmlFor="second">Second number</label>
            <input
              type="number"
              step="any"
              inputMode="decimal"
              placeholder="0"
              id="second"
              value={num2}
              onChange={(event) => {
                setNum2(event.target.value);
                setResult("");
                setError("");
              }}
            />
          </div>
        </div>
        <button className="primary">Calculate sum</button>
        <output aria-live="polite">
          <small>Result</small>
          {result === "" ? "—" : result}
        </output>

        {error !== "" && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
      </form>
    </div>
  );
}

export default Sum;
