// Import NavLink from react-router-dom to handle active route state tracking
import { NavLink } from "react-router-dom";
// Import Lucide icons for branding, nav links, and user widgets
import { LayoutDashboard, Users, BarChart3, Shield, User } from "lucide-react";
// Import DarkModeToggle component
import DarkModeToggle from "./DarkModeToggle";

export default function Sidebar() {
  // Navigation links array containing paths, labels, and matching icons
  const navItems = [
    { path: "/", label: "Dashboard", icon: LayoutDashboard },
    { path: "/leads", label: "Leads", icon: Users },
    { path: "/analytics", label: "Analytics", icon: BarChart3 },
  ];

  return (
    // Sticky sidebar layout: hidden on mobile, visible as a block on medium+ screens
    // Built with a premium border-r, slate color palette, and vertical flex structure
    <aside className="sticky top-0 left-0 hidden h-screen w-64 flex-col border-r border-slate-100 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 py-6 md:flex transition-colors duration-200">
      
      {/* Branding Header Section */}
      <div className="flex items-center space-x-2.5 px-3 mb-8">
        {/* CRM logo icon container */}
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white shadow-md shadow-blue-500/20">
          <Shield className="h-5 w-5" />
        </div>
        {/* App Title */}
        <div>
          <span className="text-base font-extrabold text-slate-800 dark:text-white tracking-tight font-roboto">CRM Lite</span>
          <span className="block text-[10px] font-bold text-primary tracking-widest uppercase">Startup Suite</span>
        </div>
      </div>

      {/* Navigation Links Menu Section */}
      <nav className="flex-1 space-y-1.5">
        {navItems.map((item) => {
          // Render each navigation item using its custom Icon
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              // Dynamically configure classes based on route active state
              className={({ isActive }) =>
                `flex items-center space-x-3 rounded-lg px-3.5 py-2.5 text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  isActive
                     ? "bg-primary text-white shadow-md shadow-blue-500/10"
                    : "text-slate-500 dark:text-gray-400 hover:bg-slate-50 dark:hover:bg-gray-700 hover:text-slate-900 dark:hover:text-white"
                }`
              }
            >
              {/* Icon component */}
              <Icon className="h-4.5 w-4.5 flex-shrink-0" />
              {/* Text label */}
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Theme Toggle Button */}
      <div className="px-2 mb-4">
        <DarkModeToggle />
      </div>

      {/* User Session Profile widget at bottom of Sidebar */}
      <div className="border-t border-slate-50 dark:border-gray-700 pt-4 px-2">
        <div className="flex items-center space-x-3">
          {/* Mock avatar profile */}
          <div className="h-9 w-9 rounded-full bg-slate-100 dark:bg-gray-700 flex items-center justify-center text-slate-500 dark:text-gray-400 font-bold border border-slate-200 dark:border-gray-600">
            <User className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            {/* User name label */}
            <h4 className="text-xs font-bold text-slate-700 dark:text-white truncate">Karthik R</h4>
            {/* User permission tier role */}
            <p className="text-[10px] font-semibold text-slate-400 dark:text-gray-550 truncate">Senior CRM Architect</p>
          </div>
        </div>
      </div>

    </aside>
  );
}
