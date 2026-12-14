// Import React helpers and the router.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
// Import the root component and the global styles (Tailwind).
import App from "./App";
import "./index.css";

// Mount the app inside <div id="root"> from index.html.
// BrowserRouter gives every component access to routing.
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
