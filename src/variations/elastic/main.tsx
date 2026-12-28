import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./elastic.css";
import { ElasticPage } from "./ElasticPage";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ElasticPage />
  </StrictMode>
);
