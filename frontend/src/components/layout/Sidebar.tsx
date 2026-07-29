import {
  ClipboardList,
  LayoutDashboard,
  PlusCircle,
  Wrench,
  X,
} from "lucide-react";
import { NavLink } from "react-router-dom";

import { useAuth } from "../../hooks/useAuth";
import type { UserRole } from "../../types/user";

type NavigationItem = {
  label: string;
  path: string;
  icon: typeof LayoutDashboard;
  allowedRoles: UserRole[];
};

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

const navigationItems: NavigationItem[] = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
    allowedRoles: [
      "Teacher",
      "Technician",
      "Facilities Director",
      "Administrator",
    ],
  },
  {
    label: "Report an Issue",
    path: "/report-issue",
    icon: PlusCircle,
    allowedRoles: ["Teacher", "Facilities Director", "Administrator"],
  },
  {
    label: "My Requests",
    path: "/my-requests",
    icon: ClipboardList,
    allowedRoles: [
      "Teacher",
      "Technician",
      "Facilities Director",
      "Administrator",
    ],
  },
  {
    label: "Technician Workspace",
    path: "/technician",
    icon: Wrench,
    allowedRoles: ["Technician", "Facilities Director", "Administrator"],
  },
];

function Sidebar({ isOpen = false, onClose = () => {} }: SidebarProps) {
  const { currentUser } = useAuth();

  const visibleNavigationItems = currentUser
    ? navigationItems.filter((item) =>
        item.allowedRoles.includes(currentUser.role),
      )
    : [];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation"
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      <aside
        className={[
          "fixed top-0 left-0 z-50 flex h-screen w-64 flex-col border-r border-slate-200 bg-white transition-transform duration-300",
          "lg:translate-x-0 lg:z-40",
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        ].join(" ")}
      >
        {/* Header */}
        <div className="flex h-20 items-center justify-between border-b border-slate-200 px-6">
          <div>
            <h1 className="text-xl font-bold text-slate-900">SchoolFix</h1>

            <p className="text-sm text-slate-500">Facilities Operations</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 hover:bg-slate-100 lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2 p-4">
          {visibleNavigationItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  [
                    "flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition",
                    isActive
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
                  ].join(" ")
                }
              >
                <Icon size={20} />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        {/* User */}
        {currentUser && (
          <div className="border-t border-slate-200 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              Signed in as
            </p>

            <p className="mt-1 text-sm font-medium text-slate-900">
              {currentUser.firstName} {currentUser.lastName}
            </p>

            <p className="text-xs text-slate-500">{currentUser.role}</p>
          </div>
        )}
      </aside>
    </>
  );
}

export default Sidebar;
