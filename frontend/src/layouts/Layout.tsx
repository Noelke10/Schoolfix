import { useState } from "react";
import { Menu } from "lucide-react";
import { Outlet } from "react-router-dom";

import Header from "../components/layout/Header";
import Sidebar from "../components/layout/Sidebar";

export default function Layout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <div className="min-h-screen lg:ml-64">
        <div className="sticky top-0 z-30 border-b border-slate-200 bg-white lg:hidden">
          <div className="flex h-16 items-center gap-3 px-4">
            <button
              type="button"
              aria-label="Open navigation"
              onClick={() => setIsSidebarOpen(true)}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            >
              <Menu size={22} />
            </button>

            <div>
              <p className="font-semibold text-slate-900">SchoolFix</p>

              <p className="text-xs text-slate-500">Facilities Operations</p>
            </div>
          </div>
        </div>

        <div className="hidden lg:block">
          <Header />
        </div>

        <main className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
