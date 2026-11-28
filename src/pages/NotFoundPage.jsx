
import { Link, useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 font-sans">
      <div className="w-full max-w-xl text-center">
        <h1 className="text-8xl sm:text-9xl font-extrabold tracking-tight text-[#0a6cff]">
          404
        </h1>
        {/* Message */}
        <h2 className="mt-4 text-2xl sm:text-3xl font-bold text-slate-900">
          Page Not Found
        </h2>
        <p className="mt-3 text-sm sm:text-base leading-7 text-slate-500">
          Oops! The page you're looking for doesn't exist,
          may have been moved, or the link is incorrect.
        </p>
        {/* Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/"
            className="w-full sm:w-auto rounded-lg bg-[#0a6cff] px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Back to Home
          </Link>
          <button
            onClick={() => navigate(-1)}
            className="w-full sm:w-auto rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-gray-100"
          >
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
}
