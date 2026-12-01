/**
 * @file App.js
 * @description The main application entry point that renders the Navbar and manages routes for various pages of the Woodland Conservation Site.
 * @author Raish Raj Joshi
 */

import React from "react";
import Navbar, { Footer } from "./Components/navi";
import Home from "./pages/Home";
import About from "./pages/About";
import Ecosystem from "./pages/Ecosystem";
import Gallery from "./pages/Gallery";
import NaturalBurial from "./pages/NaturalBurial";
import Contact from "./pages/Contact";
import MapView from "./pages/MapView";
import { Route, Routes } from "react-router-dom";
import AccessibilityButton from "./Components/AccessibilityButton";

/**
 * @function App
 * @description The main React component that defines the structure of the application.
 * It includes a navigation bar, footer, and routing for various site pages.
 *
 * @returns {JSX.Element} - The rendered application structure.
 */
function App() {
  return (
    <div className="flex flex-col min-h-screen font-sans bg-[#f4f6f4] text-neutral-900 dark:bg-[#0d0f0e] dark:text-neutral-100">
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/ecosystem" element={<Ecosystem />} />
          <Route path="/NaturalBurial" element={<NaturalBurial />} />
          <Route path="/naturalburial" element={<NaturalBurial />} />
          <Route path="/natural-burial" element={<NaturalBurial />} />
          <Route path="/contacts" element={<Contact />} />
          <Route path="/map" element={<MapView />} />
        </Routes>
      </main>
      <AccessibilityButton />
      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
