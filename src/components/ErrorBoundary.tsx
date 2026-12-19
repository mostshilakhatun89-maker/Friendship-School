import { Component, ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Application render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#fafbf9] text-[#18201b] p-6">
          <div className="max-w-md w-full bg-white border border-[#dfe5de] rounded-lg p-8 text-center">
            <h1 className="font-display text-2xl font-bold mb-3">
              পেজটি লোড করতে সমস্যা হয়েছে
            </h1>
            <p className="text-sm text-[#4a5950] mb-6 leading-relaxed">
              অনুগ্রহ করে ব্রাউজারটি রিলোড করুন। সমস্যা অব্যাহত থাকলে আবার চেষ্টা করুন।
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 text-sm font-medium text-white bg-[#1b4d3e] hover:bg-[#143b2f] rounded-md transition-colors cursor-pointer"
            >
              রিলোড করুন
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
