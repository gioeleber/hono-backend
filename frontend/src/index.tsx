import React, { StrictMode } from "react";
import ReactDOM from "react-dom/client";

import App from "./App.jsx";

import "./styles/_index.scss";

ReactDOM.createRoot(document?.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
