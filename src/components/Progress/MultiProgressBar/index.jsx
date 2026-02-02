import React, { useState } from "react";
import { v4 as uuidv4 } from "uuid";

import useLocalStorage from "../../../hooks/useLocalStorage";
import styles from "./index.module.css";

export default function MultiProgressBar() {
  const [inputs, setInputs] = useLocalStorage("multi-progress-inputs", [
    { id: 1, value: 0 },
    { id: 2, value: 0 },
  ]);

  const totalValue = inputs.reduce((sum, input) => sum + input.value, 0);
  const averageValue = totalValue / inputs.length;

  const handleInputChange = (id, rawValue) => {
    let numValue = parseInt(rawValue) || 0;

    numValue = Math.max(0, Math.min(100, numValue));

    setInputs(
      inputs.map((input) =>
        input.id === id ? { ...input, value: numValue } : input,
      ),
    );
  };

  const addInput = () => {
    setInputs([...inputs, { id: uuidv4(), value: 0 }]);
  };

  const removeInput = (id) => {
    if (inputs.length > 1) {
      setInputs(inputs.filter((input) => input.id !== id));
    }
  };

  const getColor = (percentage) => {
    if (percentage < 40) return "red";
    if (percentage < 70) return "orange";
    return "#14da98";
  };


  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h1 className={styles.title}>Multi-Input Progress Bar</h1>

        <div className={styles.inputList}>
          {inputs.map((input, index) => (
            <div key={input.id} className={styles.inputRow}>
              <label className={styles.label}>Input {index + 1}:</label>
              <input
                type="number"
                min="0"
                max="100"
                value={input.value === 0 ? "" : input.value}
                onChange={(e) => handleInputChange(input.id, e.target.value)}
                className={styles.input}
                placeholder="Enter 0-100"
              />
              <span className={styles.percent}>{input.value}%</span>
              {inputs.length > 1 && (
                <button
                  onClick={() => removeInput(input.id)}
                  className={styles.removeBtn}
                >
                  ✕
                </button>
              )}
            </div>
          ))}
        </div>

        <button onClick={addInput} className={styles.addBtn}>
          + Add Input
        </button>

        <div className={styles.averageSection}>
          <div className={styles.averageHeader}>
            <h2>Average Progress</h2>
            <span>{averageValue.toFixed(1)}%</span>
          </div>

          <div className={styles.progressTrack}>
            <div
              style={{
                width: `${averageValue}%`,
                backgroundColor: getColor(averageValue),
                transition: "width 0.5s ease-out, background-color 0.3s ease",
              }}
              className={styles.progressFill}
            >
              {averageValue > 5 && (
                <span
                  className={styles.percent}
                  style={{
                    color: "white",
                    fontWeight: "bold",
                    fontSize: "14px",
                    paddingRight: "12px",
                  }}
                >
                  {averageValue.toFixed(1)}%
                </span>
              )}
            </div>
          </div>
        </div>

        <div className={styles.subSection}>
          <h3
            className={styles.title}
            style={{
              fontSize: "20px",
              marginBottom: "16px",
              color: "#374151",
              fontWeight: "700",
            }}
          >
            Individual Contributions
          </h3>
          {inputs.map((input, index) => (
            <div key={input.id} className={styles.subItem}>
              <div className={styles.subHeader}>
                <span>Input {index + 1}</span>
                <span>{input.value}%</span>
              </div>
              <div className={styles.subTrack}>
                <div
                  style={{
                    width: `${input.value}%`,
                    backgroundColor: getColor(input.value),
                    transition:
                      "width 0.5s ease-out, background-color 0.5s ease",
                  }}
                  className={styles.subFill}
                >
                  {input.value > 8 && (
                    <span className={styles.percent}>{input.value}%</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
