import { Component } from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, Home, BookOpen } from "lucide-react";

export default class ErrorBoundary extends Component {
  state = {
    hasError: false,
    error: null,
  };

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an application rendering exception:", error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 flex items-center justify-center mx-auto text-2xl font-bold">
            <AlertTriangle className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-(color:--foreground)">
              Something Went Wrong
            </h1>
            <p className="text-xs sm:text-sm text-(color:--secondary) leading-relaxed">
              An unexpected rendering exception occurred. You can safely return to the journal or head back to the homepage.
            </p>
          </div>

          <div className="flex items-center justify-center gap-3 pt-2">
            <Link
              to="/diary"
              onClick={this.handleReset}
              className="inline-flex min-h-11 items-center justify-center gap-2 px-5 rounded-lg text-xs font-semibold bg-(--accent) text-(color:--accent-foreground) hover:bg-(--accent-hover) transition-colors"
            >
              <BookOpen className="w-4 h-4" /> Return to Journal
            </Link>
            <Link
              to="/"
              onClick={this.handleReset}
              className="inline-flex min-h-11 items-center justify-center gap-2 px-5 rounded-lg text-xs font-semibold border border-(--border) bg-(--surface) text-(color:--foreground) hover:bg-(--surface-hover) transition-colors"
            >
              <Home className="w-4 h-4" /> Homepage
            </Link>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
