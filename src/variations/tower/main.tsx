import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./tower.css";
import { TowerPage } from "./TowerPage";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <TowerPage />
  </StrictMode>
);
