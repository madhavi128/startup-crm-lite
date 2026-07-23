// Import Hooks and Suspense for state and loading boundaries
import { useState, Suspense } from "react";
// Import Outlet from react-router-dom to render matching nested route child views
import { Outlet, NavLink } from "react-router-dom";
// Import Lucide icons to handle mobile interactive layout actions
import { Menu, X, Shield, LayoutDashboard, Users, BarChart3 } from "lucide-react";
// Import custom useTheme hook to support theme toggling
import { useTheme } from "../../context/ThemeContext";
// Import the Sidebar desktop component
import Sidebar from "./Sidebar";
// Import DarkModeToggle component
import DarkModeToggle from "./DarkModeToggle";

// Custom Shimmer Loading skeleton screen to display during Suspense lazy-loading state transitions
function PageLoadingSkeleton() {
  return (
    <div className="w-full space-y-6 animate-pulse p-4">
      {/* Header Skeleton */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div className="space-y-2">
          <div className="h-8 w-48 rounded bg-slate-200 dark:bg-gray-700"></div>
          <div className="h-4 w-72 rounded bg-slate-200 dark:bg-gray-700"></div>
        </div>
        <div className="h-9 w-28 rounded bg-slate-200 dark:bg-gray-700"></div>
      </div>
      {/* Card Grid Skeleton */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-28 rounded-xl border border-slate-100 dark:border-gray-700 bg-white dark:bg-gray-800 p-6 shadow-xs"></div>
        ))}
      </div>
      {/* Detail Block Skeleton */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="h-80 rounded-xl border border-slate-100 dark:border-gray-700 bg-white dark:bg-gray-800 p-6 shadow-xs lg:col-span-2"></div>
        <div className="h-80 rounded-xl border border-slate-100 dark:border-gray-700 bg-white dark:bg-gray-800 p-6 shadow-xs"></div>
      </div>
    </div>
  );
}

export default function Layout() {
  // State to track whether the mobile sidebar overlay is open
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isDarkMode } = useTheme();

  // Navigation configurations for mobile links matching desktop sidebar
  const mobileNavItems = [
    { path: "/", label: "Dashboard", icon: LayoutDashboard },
    { path: "/leads", label: "Leads", icon: Users },
    { path: "/analytics", label: "Analytics", icon: BarChart3 },
  ];

  return (
    // Top-level structure splitting viewports
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900 text-slate-800 dark:text-white transition-colors duration-200">
      
      {/* 1. Desktop Sidebar (always visible on screen size medium and above) */}
      <Sidebar />

      {/* 2. Main Content viewport wrapper */}
      <div className="flex flex-1 flex-col min-w-0">
        
        {/* Mobile Navbar Header: Hidden on desktop (md+), visible on mobile (<md) */}
        <header className="flex h-16 items-center justify-between border-b border-slate-100 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 md:hidden">
          
          {/* Logo Brand Widget */}
          <div className="flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded bg-primary text-white shadow-xs">
              <Shield className="h-4.5 w-4.5" />
            </div>
            <span className="text-sm font-extrabold text-slate-800 dark:text-white tracking-tight font-roboto">CRM Lite</span>
          </div>

          <div className="flex items-center space-x-2">
            {/* Theme Toggle Mobile */}
            <div className="mr-1">
              <DarkModeToggle showText={false} />
            </div>

            {/* Hamburger Menu Trigger Button */}
            <button
              id="btn-mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="rounded-lg p-1.5 text-slate-500 dark:text-gray-400 hover:bg-slate-50 dark:hover:bg-gray-700 hover:text-slate-900 dark:hover:text-white transition-all cursor-pointer focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </header>

        {/* Mobile Slide-out Menu Drawer Overlay */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-40 md:hidden">
            {/* Backdrop cover overlay */}
            <div 
              className="fixed inset-0 bg-slate-900/40 dark:bg-slate-950/60 backdrop-blur-xs" 
              onClick={() => setIsMobileMenuOpen(false)}
            />
            
            {/* Drawer Container Panel */}
            <div className="fixed top-0 left-0 bottom-0 w-64 bg-white dark:bg-gray-800 p-6 shadow-xl border-r border-slate-100 dark:border-gray-700 flex flex-col justify-between animate-slide-in">
              
              {/* Drawer Content */}
              <div className="space-y-6">
                
                {/* Header title */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded bg-primary text-white">
                      <Shield className="h-4.5 w-4.5" />
                    </div>
                    <span className="text-sm font-extrabold text-slate-800 dark:text-white tracking-tight font-roboto">CRM Lite</span>
                  </div>
                  {/* Close trigger inside drawer */}
                  <button 
                    onClick={() => setIsMobileMenuOpen(false)} 
                    className="text-slate-400 dark:text-gray-500 hover:text-slate-650 dark:hover:text-white transition-all cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Mobile Links Navigation Menu list */}
                <nav className="space-y-1">
                  {mobileNavItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <NavLink
                        key={item.path}
                        to={item.path}
                        // Click link triggers drawer closing action
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={({ isActive }) =>
                          `flex items-center space-x-3 rounded-lg px-3 py-2 text-sm font-semibold transition-all ${
                            isActive
                              ? "bg-primary text-white shadow-md shadow-blue-500/10"
                              : "text-slate-500 dark:text-gray-400 hover:bg-slate-50 dark:hover:bg-gray-700 hover:text-slate-900 dark:hover:text-white"
                          }`
                        }
                      >
                        <Icon className="h-4.5 w-4.5 flex-shrink-0" />
                        <span>{item.label}</span>
                      </NavLink>
                    );
                  })}
                </nav>
              </div>

              {/* Versioning Footer */}
              <div className="border-t border-slate-50 dark:border-gray-700 pt-4 text-center">
                <span className="text-[10px] text-slate-400 dark:text-gray-500 font-bold uppercase tracking-wider">v1.0.0 (Beta)</span>
              </div>

            </div>
          </div>
        )}

        {/* 3. Main Page Content View Container */}
        <main className="flex-1 overflow-y-auto px-4 py-8 md:px-8 max-w-7xl w-full mx-auto">
          {/* React Suspense Boundary with Shimmer Skeleton screens during lazy page loading */}
          <Suspense fallback={<PageLoadingSkeleton />}>
            <Outlet />
          </Suspense>
        </main>

      </div>

    </div>
  );
}
