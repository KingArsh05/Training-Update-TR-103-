import { Link } from "react-router-dom";
import { Home } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="max-w-md mx-auto px-4 py-24 sm:py-32 text-center space-y-6">
      <div className="w-16 h-16 rounded-2xl bg-(--accent-surface) text-(color:--accent) border border-(--border) flex items-center justify-center mx-auto text-2xl font-bold">
        404
      </div>

      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-(color:--foreground)">
          Page Not Found
        </h1>
        <p className="text-xs sm:text-sm text-(color:--secondary) leading-relaxed">
          The diary page or timeline path you requested does not exist or has been relocated.
        </p>
      </div>

      <Link
        to="/"
        className="inline-flex min-h-11 items-center justify-center gap-2 px-6 rounded-lg font-medium text-xs bg-(--accent) text-(color:--accent-foreground) hover:bg-(--accent-hover) transition-colors"
      >
        <Home className="w-4 h-4" /> Return to Homepage
      </Link>
    </div>
  );
}
