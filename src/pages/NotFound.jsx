// Import React core hooks
import { useEffect } from "react";
// Import Link navigation helper from react-router-dom to safely route back
import { Link } from "react-router-dom";
// Import Lucide icons for styling context
import { AlertCircle, ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  // Set page document title on mount to describe current path error state
  useEffect(() => {
    document.title = "Page Not Found | Startup CRM Lite";
  }, []);

  return (
    // Centered wrapper filling page viewports with active slide-in animation
    <div className="flex min-h-[70vh] flex-col items-center justify-center text-center px-4 animate-slide-in">
      
      {/* Decorative Error icon container */}
      <div className="rounded-full bg-rose-50 p-6 text-rose-500 shadow-xs mb-6 animate-pulse">
        <AlertCircle className="h-16 w-16" />
      </div>

      {/* Main HTTP 404 Error header */}
      <h1 className="text-6xl font-extrabold tracking-tight text-slate-800 font-roboto">
        404
      </h1>

      {/* Primary user error feedback */}
      <h2 className="mt-3 text-2xl font-bold text-slate-700 font-roboto">
        Page Not Found
      </h2>

      {/* Supporting message detail */}
      <p className="mt-2 text-sm text-slate-500 max-w-md">
        The requested URL path does not exist, or you do not have permission to view it. Please check the spelling or return to the main dashboard.
      </p>

      {/* Action buttons structure */}
      <div className="mt-8 flex flex-col sm:flex-row gap-4 items-center justify-center">
        
        {/* Button 1: Go back to last page in history stack */}
        <button
          onClick={() => window.history.back()}
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 shadow-sm hover:bg-slate-50 transition-all cursor-pointer"
        >
          <ArrowLeft className="mr-2 h-4.5 w-4.5" />
          Go Back
        </button>

        {/* Button 2: Router link back to main dashboard path */}
        <Link
          to="/"
          className="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-blue-700 transition-all cursor-pointer"
        >
          <Home className="mr-2 h-4.5 w-4.5" />
          Return Dashboard
        </Link>
      </div>

    </div>
  );
}
