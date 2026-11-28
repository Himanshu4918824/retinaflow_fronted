import { Outlet, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Sidebar from "./Sidebar";
import Header from "../admin/homepage/Header";
import "./Layout.css";

export default function Layout() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setSidebarOpen(false);
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token && mounted) {
      navigate("/");
    }
  }, [mounted, navigate]);

  return (
    <div className="layout">
      <Header onToggleSidebar={() => setSidebarOpen((p) => !p)} />
      <div className="layout-body">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className="layout-content">
          <Outlet />
        </main>
        {sidebarOpen && (
          <div className="layout-overlay" onClick={() => setSidebarOpen(false)} />
        )}
      </div>
    </div>
  );
}
