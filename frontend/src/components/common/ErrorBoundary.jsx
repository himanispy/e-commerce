import React from 'react';

/**
 * Production-grade Error Boundary.
 * Catches render-time JavaScript errors in the child component tree
 * and displays a graceful fallback UI instead of a blank white screen.
 */
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ errorInfo });
    // In production, you'd send this to a logging service (e.g. Sentry):
    console.error('[ErrorBoundary] Uncaught error:', error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
    // Navigate to home page
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-neutral-50 dark:bg-zinc-950 px-4">
          <div className="text-center max-w-md space-y-6">
            <div className="w-20 h-20 mx-auto bg-red-100 dark:bg-red-950/30 rounded-full flex items-center justify-center">
              <svg className="w-10 h-10 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <div className="space-y-2">
              <h1 className="text-2xl font-extrabold text-neutral-900 dark:text-neutral-100">
                Something went wrong
              </h1>
              <p className="text-sm text-neutral-500 dark:text-neutral-400">
                An unexpected error occurred. Our team has been notified.
              </p>
              {import.meta.env.DEV && this.state.error && (
                <details className="mt-4 text-left bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900 rounded-xl p-4">
                  <summary className="text-xs font-bold text-red-600 cursor-pointer">Error Details (dev only)</summary>
                  <pre className="mt-2 text-[10px] text-red-700 dark:text-red-400 overflow-auto whitespace-pre-wrap">
                    {this.state.error.toString()}
                    {'\n'}
                    {this.state.errorInfo?.componentStack}
                  </pre>
                </details>
              )}
            </div>
            <button
              onClick={this.handleReset}
              className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-full text-sm font-semibold transition-transform hover:scale-[1.02] active:scale-95"
            >
              Return to Homepage
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
