import { Component, type ReactNode } from "react";

interface SceneBoundaryProps {
  children: ReactNode;
  onError: () => void;
}

/** Keeps the rest of the page alive if the 3D scene fails to download or start. */
export class SceneBoundary extends Component<SceneBoundaryProps, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}
