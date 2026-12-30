import React, { useCallback, useEffect, useRef, useState } from "react";
import { Outlet } from "react-router-dom";
import { Menu } from "lucide-react";
import Sidebar from "./Sidebar";

const DashboardLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);
  const closeSidebar = useCallback(() => setSidebarOpen(false), []);

  useEffect(() => {
    if (!sidebarOpen) {
      // Hand focus back to the button that opened the menu.
      if (wasOpen.current) menuButton.current?.focus();
      wasOpen.current = false;
      return;
    }
    wasOpen.current = true;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeSidebar();
    };
    // The menu is always visible at this width, so the page must not stay inert.
    const desktop = window.matchMedia("(min-width: 1024px)");
    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", closeSidebar);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", closeSidebar);
    };
  }, [sidebarOpen, closeSidebar]);

  return (
    <div className="min-h-screen bg-[#0A0A0F]">
      <Sidebar isOpen={sidebarOpen} onClose={closeSidebar} />

      {/* Mobile top bar */}
      <div inert={sidebarOpen} className="lg:hidden fixed top-0 left-0 right-0 z-30 bg-[#0E0E16] border-b border-[#2D2D3F] px-4 py-3 flex items-center gap-3">
        <button
          ref={menuButton}
          type="button"
          aria-label="Open menu"
          aria-expanded={sidebarOpen}
          aria-controls="sidebar"
          onClick={() => setSidebarOpen(true)}
          className="text-slate-400 hover:text-white transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
        <span className="font-mono text-sm font-semibold text-white">
          CP Tracker
        </span>
      </div>

      {/* Main content — offset for sidebar on desktop, offset for top bar on mobile */}
      <main inert={sidebarOpen} className="lg:ml-60 min-h-screen pt-14 lg:pt-0">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;