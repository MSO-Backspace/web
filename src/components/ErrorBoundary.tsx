import { Component, type ErrorInfo, type ReactNode } from "react";

type Props = { children: ReactNode };
type State = { failed: boolean };

export class ErrorBoundary extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("render failed", error, info.componentStack);
  }

  render() {
    if (this.state.failed) {
      return (
        <section className="section">
          <h1>Что-то сломалось</h1>
          <p>Обновите страницу. Если не помогает — напишите нам, мы уже смотрим.</p>
        </section>
      );
    }
    return this.props.children;
  }
}
