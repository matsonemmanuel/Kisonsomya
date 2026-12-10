
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import "./index.css";

const root = document.getElementById("root");

if (root) {
  const application = (
    <React.StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </React.StrictMode>
  );

  if (root.dataset.serverRendered) {
    ReactDOM.hydrateRoot(root, application);
  } else {
    ReactDOM.createRoot(root).render(application);
  }
}
