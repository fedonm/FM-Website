import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
}

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    console.error('Application error boundary caught an error:', error, errorInfo);
  }

  private handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      const isGreek = document.documentElement.getAttribute('lang') !== 'en';
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#fcfbf9] dark:bg-[#0c1524] text-[#1a1917] dark:text-[#f1f5f9] px-6">
          <div className="max-w-md w-full rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-[#131f36] p-8 text-center shadow-md space-y-4">
            <h1 className="font-serif text-2xl font-medium">
              {isGreek ? 'Κάτι πήγε στραβά' : 'Something went wrong'}
            </h1>
            <p className="text-sm text-stone-600 dark:text-slate-400">
              {isGreek
                ? 'Παρουσιάστηκε ένα απρόσμενο σφάλμα. Παρακαλούμε ανανεώστε τη σελίδα.'
                : 'An unexpected error occurred. Please reload the page to try again.'}
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-teal-700 hover:bg-teal-600 text-white text-sm font-medium transition-colors cursor-pointer"
            >
              {isGreek ? 'Ανανέωση σελίδας' : 'Reload page'}
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
