import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Unhandled application error:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-sand-50 px-6 text-center">
          <h1 className="font-serif text-2xl text-savannah-900 mb-3">Something went wrong</h1>
          <p className="text-sm text-charcoal-600 max-w-md mb-6">
            An unexpected error occurred. Please reload the page. If the problem persists, it may
            be a temporary issue with the platform.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="rounded-full bg-savannah-800 px-5 py-2 text-sm font-semibold text-sand-50 hover:bg-savannah-700 transition-colors"
          >
            Reload
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
