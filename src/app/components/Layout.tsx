import { NavLink, Outlet } from "react-router";

const navItems = [
  ["Home", "/"],
  ["Work", "/work"],
  ["Resume", "/resume"],
  ["Contact", "/contact"],
] as const;

export function Layout() {
  return (
    <div className="min-h-screen bg-[#f4f1e9] text-[#0a0a0a] font-sans">
      <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-6 py-6 text-white md:px-12">
        <NavLink to="/" className="text-sm font-semibold tracking-tight">
          Dimitry Boreyko <span className="hidden font-normal text-white/50 sm:inline">— Aerospace Engineer</span>
        </NavLink>
        <nav aria-label="Primary navigation" className="flex gap-4 text-xs sm:gap-7 sm:text-sm">
          {navItems.map(([label, path]) => (
            <NavLink key={path} to={path} end={path === "/"} className={({ isActive }) => isActive ? "text-white underline underline-offset-8" : "text-white/65 transition hover:text-white"}>
              {label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main><Outlet /></main>
      <footer className="flex flex-col justify-between gap-2 bg-[#0b0b0b] px-6 py-7 text-xs text-zinc-500 sm:flex-row md:px-12">
        <span>© 2026 Dimitry Boreyko</span>
        <span>Tuscaloosa, Alabama · The University of Alabama</span>
      </footer>
    </div>
  );
}
