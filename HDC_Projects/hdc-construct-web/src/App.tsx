// src/App.tsx
import React, { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";

function SidebarLink({ to, label }: { to: string; label: string }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        [
          "block w-full text-left px-3 py-2 rounded-lg transition",
          // active: black background, white text
          isActive
            ? "bg-black text-white"
            // not active: dark-gray text, but on hover show black background + white text
            : "text-gray-700 hover:bg-black hover:text-white"
        ].join(" ")
      }
      end
    >
      {label}
    </NavLink>
  );
}

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const nav = [
    { to: "/", label: "Dashboard" },
    { to: "/projects", label: "Projects" },
    { to: "/inventory", label: "Inventory" },
    { to: "/daily-logs", label: "Daily Logs" },
    { to: "/approvals", label: "Approvals" },
    { to: "/reports", label: "Reports" },
    { to: "/settings", label: "Settings" },
  ];

  return (
    // use the token as page background via the .app-bg helper we added to index.css
    <div className="min-h-screen app-bg text-gray-900">
      {/* Black header */}
      <header className="sticky top-0 z-40 bg-black border-b border-gray-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-md border border-gray-200 hover:bg-gray-50"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
            >
              <span className="block w-5 h-[2px] bg-white mb-1" />
              <span className="block w-5 h-[2px] bg-white mb-1" />
              <span className="block w-5 h-[2px] bg-white" />
            </button>
            {/* Company name updated */}
            <a className="font-bold tracking-tight text-white text-lg" href="#">
              HDC Building Solutions
            </a>
          </div>
          <div className="flex items-center gap-3">
            <input
              placeholder="Search…"
              className="hidden sm:block w-64 px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
            />
            <div className="w-8 h-8 rounded-full bg-white text-black grid place-items-center text-sm">
              DK
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex gap-6 py-6">
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-20">
              <nav className="space-y-1">
                {nav.map((n) => (
                  <SidebarLink key={n.to} to={n.to} label={n.label} />
                ))}
              </nav>
            </div>
          </aside>

          {/* main content outlet */}
          <main className="flex-1">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
