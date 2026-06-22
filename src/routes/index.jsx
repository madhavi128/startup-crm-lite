// Import lazy loading utility to defer component loading
import { lazy } from "react";
// Import Route and Routes routing elements from react-router-dom to define path maps
import { Routes, Route } from "react-router-dom";
// Import the common layout container component that holds the global sidebar shell
import Layout from "../components/common/Layout";

// 1. Lazy load the Dashboard component to optimize initial page loading bundle sizes
const Dashboard = lazy(() => import("../pages/Dashboard"));
// 2. Lazy load the Lead Management component, loaded only when hitting the /leads path
const Leads = lazy(() => import("../pages/Leads"));
// 3. Lazy load the Analytics component, loaded dynamically on /analytics path request
const Analytics = lazy(() => import("../pages/Analytics"));
// 4. Lazy load the 404 Error page view, resolved for all unmatched fallback paths
const NotFound = lazy(() => import("../pages/NotFound"));

export default function AppRoutes() {
  return (
    // Outer Routes container that manages routing hierarchy and component state matching
    <Routes>
      
      {/* Define the parent path "/" which mounts the core Layout element */}
      {/* Every route inside this block inherits the Layout page structure (sidebar + layout) */}
      <Route path="/" element={<Layout />}>
        
        {/* Route A: Default path component ("/") mounting the lazy-loaded Dashboard component */}
        <Route index element={<Dashboard />} />
        
        {/* Route B: Leads path ("/leads") mounting the lazy-loaded Lead Management page */}
        <Route path="leads" element={<Leads />} />
        
        {/* Route C: Analytics path ("/analytics") mounting the lazy-loaded Analytics view */}
        <Route path="analytics" element={<Analytics />} />
        
        {/* Route D: Fallback path ("*") matching all non-existent paths to render the 404 view */}
        <Route path="*" element={<NotFound />} />
        
      </Route>
      
    </Routes>
  );
}
