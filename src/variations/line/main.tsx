import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./line.css";
import { LinePage } from "./LinePage";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LinePage />
  </StrictMode>
);
