import React, { useState, useEffect, useRef } from "react";

import styles from "./index.module.css";
import useLocalStorage from "../../../hooks/useLocalStorage";

export default function CountdownTimer() {
  const [duration, setDuration] = useLocalStorage("timer-duration", 10);
  const [remainingTime, setRemainingTime] = useLocalStorage(
    "timer-remaining",
    10000,
  );
  const [status, setStatus] = useLocalStorage("timer-status", "idle");
  const [endTime, setEndTime] = useLocalStorage("timer-endTime", null);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (status === "Running") {
      intervalRef.current = setInterval(() => {
        const now = Date.now();
        const timeLeft = endTime - now;

        if (timeLeft <= 0) {
          setRemainingTime(0);
          setStatus("Completed");
          clearInterval(intervalRef.current);
        } else {
          setRemainingTime(timeLeft);
        }
      }, 10);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [status, endTime]);

  const handleStart = () => {
    const now = Date.now();
    const durationMs = duration * 1000;

    setEndTime(now + durationMs);
    setRemainingTime(durationMs);
    setStatus("Running");
  };

  const handlePause = () => {
    setStatus("Paused");
  };

  const handleResume = () => {
    const now = Date.now();
    setEndTime(now + remainingTime);
    setStatus("Running");
  };

  const handleReset = () => {
    setStatus("Idle");
    setRemainingTime(duration * 1000);
    setEndTime(null);

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  };

  const handleDurationChange = (e) => {
    const value = parseInt(e.target.value) || 0;

    if (value >= 0) {
      setDuration(value);
      setRemainingTime(value * 1000);
    }
  };

  const formatTime = (milliseconds) => {
    const totalSeconds = Math.floor(milliseconds / 1000);

    const seconds = totalSeconds % 60;
    const minutes = Math.floor(totalSeconds / 60) % 60;
    const hours = Math.floor(totalSeconds / 3600);

    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  };

  const getStatusText = () => {
    if (status === "Running") return "Running";
    if (status === "Paused") return "Paused";
    if (status === "Completed") return "Completed";
    return "Ready";
  };

  const getStatusColor = () => {
    if (status === "Running") return "#10b981";
    if (status === "Paused") return "#f59e0b";
    if (status === "Completed") return "#ef4444";
    return "#64748b";
  };

  const isInputDisabled = status === "Running" || status === "Paused";
  const isStartDisabled = status === "Running" || status === "Completed";
  const isPauseDisabled = status !== "Running";
  const isResumeDisabled = status !== "Paused";

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>Timer</h1>

        <div className={styles.inputSection}>
          <label className={styles.label}>Set Timer Duration (seconds):</label>
          <input
            type="number"
            min="0"
            value={duration == "0" ? "" : duration}
            onChange={handleDurationChange}
            disabled={isInputDisabled}
            className={styles.input}
            placeholder="Enter seconds"
          />
        </div>

        <div className={styles.timerDisplay}>
          <div className={styles.time}>{formatTime(remainingTime)}</div>
          <div className={styles.status} style={{ color: getStatusColor() }}>
            {getStatusText()}
          </div>
        </div>

        <div className={styles.controls}>
          <button
            onClick={handleStart}
            disabled={isStartDisabled}
            className={`${styles.btn} ${styles.btnStart}`}
          >
            Start
          </button>

          <button
            onClick={handlePause}
            disabled={isPauseDisabled}
            className={`${styles.btn} ${styles.btnPause}`}
          >
            Pause
          </button>

          <button
            onClick={handleResume}
            disabled={isResumeDisabled}
            className={`${styles.btn} ${styles.btnResume}`}
          >
            Resume
          </button>

          <button
            onClick={handleReset}
            className={`${styles.btn} ${styles.btnReset}`}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
