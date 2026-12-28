import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./fold.css";
import { FoldPage } from "./FoldPage";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <FoldPage />
  </StrictMode>
);
