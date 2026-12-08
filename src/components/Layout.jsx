
import { useState } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { StoreProvider } from "../data/store";

function Shell() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="app-shell">

      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="main-area">

        <Navbar onMenu={() => setSidebarOpen(true)} />

        <div className="content-area">
          <Outlet />
        </div>

        <footer className="footer">
          © 2026 Pesa Tracker
          <span>Take control of your money.</span>
        </footer>

      </main>
    </div>
  );
}

export default function Layout() {
  return (
    <StoreProvider>
      <Shell />
    </StoreProvider>
  );
}
