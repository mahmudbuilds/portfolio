import { createRoot } from "react-dom/client";
import "./particles.css";
import { ParticlesPage } from "./ParticlesPage";

// No StrictMode: its double mount would build the WebGL context twice on one canvas.
createRoot(document.getElementById("root")!).render(<ParticlesPage />);
