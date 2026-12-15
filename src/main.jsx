import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error('ArtifyCraftz ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F7FAF8] text-[#0F1F17] flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-2xl bg-white border border-[#D1E3D8] p-6 shadow-sm space-y-3 text-center">
            <h1 className="font-serif text-2xl text-[#14532D]">ArtifyCraftz Atelier</h1>
            <p className="text-sm text-[#374151]">
              Something went wrong while rendering the page. Please refresh to try again.
            </p>
            <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-lg p-2.5 font-mono break-words">
              {this.state.error?.message || 'Unexpected runtime error'}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 rounded-full bg-[#14532D] hover:bg-[#15803D] text-white text-xs font-semibold transition-colors"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
);
