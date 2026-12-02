import {
  Boxes,
  ClipboardList,
  LayoutDashboard,
  PlusCircle,
  HardHat,
  Wrench,
  X,
  CalendarClock,
  MapPinned,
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
  {
    label: "Work Orders",
    path: "/work-orders",
    icon: HardHat,
    allowedRoles: ["Technician", "Facilities Director", "Administrator"],
  },
  {
    label: "Assets",
    path: "/assets",
    icon: Boxes,
    allowedRoles: ["Technician", "Facilities Director", "Administrator"],
  },
  {
    label: "Locations",
    path: "/locations",
    icon: MapPinned,
    allowedRoles: ["Technician", "Facilities Director", "Administrator"],
  },
  {
    label: "Preventive Maintenance",
    path: "/preventive-maintenance",
    icon: CalendarClock,
    allowedRoles: ["Technician", "Facilities Director", "Administrator"],
  },
];

function Sidebar({ isOpen = false, onClose = () => undefined }: SidebarProps) {
  const { currentUser, signOut } = useAuth();

  const visibleNavigationItems = currentUser
    ? navigationItems.filter((item) =>
        item.allowedRoles.includes(currentUser.role),
      )
    : [];

  return (
    <>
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
          "fixed left-0 top-0 z-50 flex h-screen w-64 flex-col border-r border-slate-200 bg-white transition-transform duration-300",
          "lg:z-40 lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        ].join(" ")}
      >
        <div className="flex h-20 items-center justify-between border-b border-slate-200 px-6">
          <div>
            <h1 className="text-xl font-bold text-slate-900">SchoolFix</h1>

            <p className="text-sm text-slate-500">Facilities Operations</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation"
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 space-y-2 overflow-y-auto p-4">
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

        {currentUser && (
          <div className="border-t border-slate-200 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              Signed in as
            </p>

            <p className="mt-1 text-sm font-medium text-slate-900">
              {currentUser.firstName} {currentUser.lastName}
            </p>

            <p className="text-xs text-slate-500">{currentUser.role}</p>

            <button
              type="button"
              onClick={() => {
                void signOut();
                onClose();
              }}
              className="mt-3 w-full rounded-lg px-3 py-2 text-left text-sm font-medium text-red-600 hover:bg-red-50 lg:hidden"
            >
              Sign out
            </button>
          </div>
        )}
      </aside>
    </>
  );
}

export default Sidebar;
