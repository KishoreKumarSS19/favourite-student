import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { BrowserRouter } from "react-router-dom";  // ✅ IMPORTANT

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <BrowserRouter>   {/* ✅ Router MUST be here */}
      <App />
    </BrowserRouter>
  </React.StrictMode>
);