import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    // Surface it for debugging during development.
    console.error('Plateful crashed:', error, info);
  }

  handleReset = () => {
    this.setState({ error: null });
  };

  render() {
    if (this.state.error) {
      return (
        <div className="min-h-[70vh] flex items-center justify-center px-5">
          <div className="card max-w-md w-full p-8 text-center">
            <div className="w-12 h-12 rounded-2xl bg-red-50 border border-red-100 flex items-center justify-center mx-auto mb-5">
              <svg viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                <path d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
              </svg>
            </div>
            <h2 className="font-display font-semibold text-2xl text-stone-900">Something went wrong</h2>
            <p className="text-sm text-stone-500 mt-2">
              This page hit an unexpected error. Try again, or reload the app.
            </p>
            {this.state.error?.message && (
              <p className="mt-3 text-xs text-stone-400 font-mono break-words bg-stone-50 rounded-lg p-3">
                {String(this.state.error.message)}
              </p>
            )}
            <div className="flex gap-3 mt-6">
              <button onClick={this.handleReset}
                className="flex-1 py-2.5 rounded-xl bg-brand-600 text-white font-bold hover:bg-brand-700 transition-colors">
                Try again
              </button>
              <button onClick={() => window.location.reload()}
                className="flex-1 py-2.5 rounded-xl border border-stone-200 text-stone-700 font-bold hover:bg-stone-50 transition-colors">
                Reload
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
