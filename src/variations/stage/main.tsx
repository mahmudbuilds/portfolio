import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./stage.css";
import { StagePage } from "./StagePage";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <StagePage />
  </StrictMode>
);
