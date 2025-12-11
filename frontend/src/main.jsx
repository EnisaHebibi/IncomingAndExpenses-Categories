import React from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import { StrictMode } from "react";
import APP from "./APP.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <APP />
  </StrictMode>
);
