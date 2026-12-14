// Import router pieces: NavLink highlights the active page, Outlet shows the current page.
import { Link, NavLink, Outlet } from "react-router-dom";
// Import icons.
import { LayoutDashboard, LogIn, LogOut, NotebookPen, UserPlus, House } from "lucide-react";
import { Button } from "./ui/button";
import { cn } from "../lib/utils";

// Classes for one navigation link. isActive is true for the page we are on.
function navLinkClass({ isActive }) {
  return cn(
    "inline-flex shrink-0 items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500",
    isActive ? "bg-indigo-50 text-indigo-700" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
  );
}

// Layout: shared header, page area and footer for every page.
// Props: user (null when signed out) and onSignOut (function from App).
export default function Layout({ user, onSignOut }) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-2 sm:px-6">
          {/* Brand: always links to the home page. */}
          <Link to="/" className="flex items-center gap-2 rounded-md py-1 text-base font-bold text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500">
            <span className="rounded-md bg-indigo-600 p-1.5 text-white">
              <NotebookPen className="h-4 w-4" aria-hidden="true" />
            </span>
            Campus Workspace
          </Link>

          {/* Signed-in area: email and sign out (moves up beside the brand on small screens). */}
          <div className="flex items-center gap-2 md:order-3">
            {user && (
              <>
                <span className="hidden max-w-[220px] truncate text-sm text-slate-600 sm:inline" title={user.email}>
                  {user.email}
                </span>
                <Button variant="outline" size="sm" onClick={onSignOut}>
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  Sign out
                </Button>
              </>
            )}
          </div>

          {/* Main navigation: full width second row on mobile, centre on desktop. */}
          <nav aria-label="Main navigation" className="order-3 -mx-1 flex w-full gap-1 overflow-x-auto pb-1 md:order-2 md:mx-0 md:w-auto md:pb-0">
            <NavLink to="/" end className={navLinkClass}>
              <House className="h-4 w-4" aria-hidden="true" />
              Home
            </NavLink>
            {user ? (
              <>
                <NavLink to="/dashboard" className={navLinkClass}>
                  <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
                  Dashboard
                </NavLink>
                <NavLink to="/notes" className={navLinkClass}>
                  <NotebookPen className="h-4 w-4" aria-hidden="true" />
                  My Notes
                </NavLink>
              </>
            ) : (
              <>
                <NavLink to="/login" className={navLinkClass}>
                  <LogIn className="h-4 w-4" aria-hidden="true" />
                  Login
                </NavLink>
                <NavLink to="/register" className={navLinkClass}>
                  <UserPlus className="h-4 w-4" aria-hidden="true" />
                  Register
                </NavLink>
              </>
            )}
          </nav>
        </div>
      </header>

      {/* Outlet: the page for the current route appears here. */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
        <Outlet />
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-4 text-center text-xs text-slate-500 sm:px-6">
          Campus Workspace is a student project for CSE-2340 Software Development I (MP5 + MP6).
        </div>
      </footer>
    </div>
  );
}
