import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./pad.css";
import { PadPage } from "./PadPage";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <PadPage />
  </StrictMode>
);
