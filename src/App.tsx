import React from "react";
import { Routes, Route } from "react-router-dom";
// Remove import of Index if it's not needed anymore
// import Index from "./pages/Index";
import BakeryLanding from "./pages/BakeryLanding"; // Import the new BakeryLanding page

function App() {
  return (
    <Routes>
      {/* Set BakeryLanding as the default route */}
      <Route path="/" element={<BakeryLanding />} />
      {/* Remove or comment out any other default routes if they exist */}
      {/* <Route path="/index" element={<Index />} /> */}
    </Routes>
  );
}

export default App;