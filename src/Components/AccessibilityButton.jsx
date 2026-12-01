/* @author Rakuzhuwo
/Add a functionality feature to allow the 
/button to be scaled to each page
*/
import React, { useState } from "react";
import AccessibilityTab from "./AccessibilityTab";
import { FiSettings } from "react-icons/fi";

const AccessibilityButton = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating button */}
      <button
        type="button"
        aria-label="Accessibility Settings"
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-5 right-5 z-50 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 border border-white/20 dark:border-black/15 p-3.5 rounded-full shadow-xl hover:scale-105 transition"
      >
        <FiSettings size={22} />
      </button>

      {/* Accessibility Panel */}
      {isOpen && <AccessibilityTab />}
    </>
  );
};

export default AccessibilityButton;
