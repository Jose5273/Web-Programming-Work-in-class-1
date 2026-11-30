import { useState } from "react";
import "./Sum.css";

function Sum({ onBack }) {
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

    setResult(total);
    setError("");
  }

  return (
    <div className="sum-panel">
      <form className="sum-form" onSubmit={handleSubmit} noValidate>
        <div className="sum-inputs">
          <input
            type="number"
            step="any"
            inputMode="decimal"
            placeholder="num1"
            aria-label="num1"
            value={num1}
            onChange={(event) => {
              setNum1(event.target.value);
              setError("");
            }}
          />
          <input
            type="number"
            step="any"
            inputMode="decimal"
            placeholder="num2"
            aria-label="num2"
            value={num2}
            onChange={(event) => {
              setNum2(event.target.value);
              setError("");
            }}
          />
        </div>

        <div className="sum-result-row">
          <input
            type="text"
            className="sum-result"
            placeholder="Result"
            aria-label="Result"
            value={result}
            readOnly
          />
          <button type="submit" className="sum-button">
            Sum
          </button>
        </div>

        {error !== "" && <p className="sum-error">{error}</p>}
      </form>

      <button type="button" className="sum-back" onClick={onBack}>
        Back
      </button>
    </div>
  );
}

export default Sum;
