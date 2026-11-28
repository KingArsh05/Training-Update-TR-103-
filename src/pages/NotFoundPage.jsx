import { Link } from "react-router-dom";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="max-w-md mx-auto px-4 py-24 text-center space-y-4">
      <div className="text-6xl font-black text-emerald-800 dark:text-emerald-500">
        404
      </div>
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
        Page Not Found
      </h1>
      <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
        The route you are looking for does not exist in this developer diary.
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-emerald-800 text-white dark:bg-emerald-500 dark:text-zinc-950 shadow-sm"
      >
        <Home className="w-4 h-4" /> Return to Home
      </Link>
    </div>
  );
}
