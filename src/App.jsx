// Import BrowserRouter from react-router-dom to manage HTML5 history session stack routing
import { BrowserRouter } from "react-router-dom";
// Import Toaster from react-hot-toast to manage notifications globally
import { Toaster } from "react-hot-toast";
// Import our custom route definitions mapping view paths
import AppRoutes from "./routes";

export default function App() {
  return (
    // Wrap the entire application in BrowserRouter to provide routing context down the DOM tree
    <BrowserRouter>
      {/* Toast notifications rendering container */}
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            fontFamily: "Inter, Roboto, sans-serif",
            fontSize: "13px",
            fontWeight: "500",
            borderRadius: "8px",
          }
        }}
      />
      {/* Mount and render the defined app routes structure */}
      <AppRoutes />
    </BrowserRouter>
  );
}
