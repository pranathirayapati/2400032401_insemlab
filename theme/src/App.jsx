import React from "react";
import { ThemeProvider } from "./ThemeContext";
import ThemeToggle from "./ThemeToggle";
import "./styles.css";

export default function App() {
  return (
    <ThemeProvider>
      <div style={{ padding: "20px" }}>
        <h1>Theme Toggle Example</h1>
        <ThemeToggle />
      </div>
    </ThemeProvider>
  );
}
