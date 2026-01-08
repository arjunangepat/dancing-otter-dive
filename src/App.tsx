import React from "react";
import { Routes, Route } from "react-router-dom";
import Index from "./pages/Index"; // Keep the original Index page import
import BakeryLanding from "./pages/BakeryLanding"; // Import the new BakeryLanding page

function App() {
  return (
    <Routes>
      {/* Keep the original route for Index if it exists */}
      <Route path="/" element={<Index />} />
      {/* Add the BakeryLanding page as the default route */}
      <Route path="/bakery" element={<BakeryLanding />} />
    </Routes>
  );
}

export default App;