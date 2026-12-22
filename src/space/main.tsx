import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./space.css";
import { SpacePortfolio } from "./SpacePortfolio";

const rootEl = document.getElementById("root")!;

createRoot(rootEl).render(
  <StrictMode>
    <SpacePortfolio />
  </StrictMode>
);
