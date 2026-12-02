import { useState } from "react";
import { Link } from "react-router-dom";

import { useAuth } from "../../hooks/useAuth";

function Header() {
  const { currentUser, signOut } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="relative flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
      <div>
        <h1 className="text-xl font-bold text-slate-900">SchoolFix</h1>

        <p className="text-sm text-slate-500">Facilities Operations</p>
      </div>

      <div className="relative">
        {currentUser ? (
          <>
            <button
              type="button"
              onClick={() => setIsMenuOpen((open) => !open)}
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-left hover:bg-slate-100"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
                {currentUser.firstName.charAt(0)}
                {currentUser.lastName.charAt(0)}
              </div>

              <div className="hidden sm:block">
                <p className="font-semibold text-slate-900">
                  {currentUser.firstName} {currentUser.lastName}
                </p>

                <p className="text-sm text-slate-500">{currentUser.role}</p>
              </div>

              <span
                className={`text-sm text-slate-500 transition-transform ${
                  isMenuOpen ? "rotate-180" : ""
                }`}
              >
                ▼
              </span>
            </button>

            {isMenuOpen && (
              <div className="absolute right-0 z-50 mt-2 w-72 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
                <div className="border-b border-slate-100 px-3 py-3">
                  <p className="font-semibold text-slate-900">
                    {currentUser.firstName} {currentUser.lastName}
                  </p>

                  <p className="text-sm text-slate-500">{currentUser.email}</p>
                </div>

                <div className="mt-2 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      void signOut();
                      setIsMenuOpen(false);
                    }}
                    className="w-full rounded-lg px-3 py-2 text-left text-sm font-medium text-red-600 hover:bg-red-50"
                  >
                    Sign out
                  </button>
                </div>
              </div>
            )}
          </>
        ) : (
          <Link
            to="/login"
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            Sign in
          </Link>
        )}
      </div>
    </header>
  );
}

export default Header;