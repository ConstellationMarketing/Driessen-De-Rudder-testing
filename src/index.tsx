import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Frame } from "./screens/Frame/Frame";
import { ThankYou } from "./screens/ThankYou/ThankYou";

createRoot(document.getElementById("app") as HTMLElement).render(
  <StrictMode>
    <Router>
      <Routes>
        <Route path="/" element={<Frame />} />
        <Route path="/thank-you" element={<ThankYou />} />
      </Routes>
    </Router>
  </StrictMode>,
);
