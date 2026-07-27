import { useLocation } from "react-router-dom";

function Header() {
  const { pathname } = useLocation();

  const getPageTitle = () => {
    if (pathname === "/dashboard") return "Dashboard";
    if (pathname === "/report-issue") return "Report an Issue";
    if (pathname === "/my-requests") return "My Requests";
    if (pathname.startsWith("/requests/")) return "Request Details";
    if (pathname === "/technician") return "Technician Workspace";

    return "SchoolFix";
  };

  return (
    <header className="flex items-center justify-between border-b border-slate-200 bg-white px-8 py-5">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">{getPageTitle()}</h1>

        <p className="mt-1 text-sm text-slate-500">Facilities Operations</p>
      </div>

      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="font-medium text-slate-900">Aaron Noelke</p>

          <p className="text-sm text-slate-500">Facilities Manager</p>
        </div>

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white font-semibold">
          A
        </div>
      </div>
    </header>
  );
}

export default Header;
