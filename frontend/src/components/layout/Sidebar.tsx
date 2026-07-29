import {
  ClipboardList,
  LayoutDashboard,
  PlusCircle,
  Wrench,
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

function Sidebar() {
  const { currentUser } = useAuth();

  const visibleNavigationItems = currentUser
    ? navigationItems.filter((item) =>
        item.allowedRoles.includes(currentUser.role),
      )
    : [];

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-slate-200 bg-white">
      <div className="flex h-20 items-center border-b border-slate-200 px-6">
        <div>
          <h1 className="text-xl font-bold text-slate-900">SchoolFix</h1>

          <p className="text-sm text-slate-500">Facilities Operations</p>
        </div>
      </div>

      <nav className="space-y-2 p-4">
        {visibleNavigationItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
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

      {currentUser && (
        <div className="absolute bottom-0 w-full border-t border-slate-200 p-4">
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
  );
}

export default Sidebar;
