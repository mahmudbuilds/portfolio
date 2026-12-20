import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App.tsx";

export function render(initialPath = "/"): string {
  return renderToString(
    <StrictMode>
      <App initialPath={initialPath} />
    </StrictMode>
  );
}
