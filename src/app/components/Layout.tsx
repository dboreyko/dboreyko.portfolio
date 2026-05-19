import { Outlet } from "react-router";
import { Link } from "react-router";

export function Layout() {
  return (
    <div className="min-h-screen flex flex-col relative bg-[#09090b] text-zinc-300 font-sans selection:bg-zinc-800 selection:text-white">
      <header className="w-full">
        <div className="max-w-5xl mx-auto px-6 h-24 flex items-center justify-between">
          <Link to="/" className="font-medium text-zinc-200 hover:text-white transition-colors tracking-tight text-sm">
            Dimitry Boreyko
          </Link>
          
          <nav className="hidden md:flex gap-6 text-sm text-zinc-400 font-medium">
            <a href="/#projects" className="hover:text-zinc-200 transition-colors">Projects</a>
            <a href="/#skills" className="hover:text-zinc-200 transition-colors">Skills</a>
            <a href="/#experience" className="hover:text-zinc-200 transition-colors">Experience</a>
            <a href="/#contact" className="hover:text-zinc-200 transition-colors">Resume</a>
          </nav>
          
          <div className="md:hidden text-sm font-medium text-zinc-500">
            Menu
          </div>
        </div>
      </header>
      
      <main className="flex-1 w-full max-w-5xl mx-auto px-6 py-10 md:py-16">
        <Outlet />
      </main>
      
      <footer id="contact" className="w-full mt-10">
        <div className="max-w-5xl mx-auto px-6 py-12 flex flex-col md:flex-row justify-between items-start gap-12 border-t border-zinc-900/50">
          <div className="space-y-4 max-w-sm">
            <h3 className="text-sm text-zinc-200 font-medium">Dimitry Boreyko</h3>
            <p className="text-zinc-500 text-sm leading-relaxed">
            Aerospace engineering student seeking internships in defense aerospace, UAV systems, autonomy, and hardware engineering.
            </p>
          </div>
          
          <div className="flex flex-col gap-2.5 text-sm text-zinc-500">
            <a href="mailto:dboreyko@crimsonua.edu" className="hover:text-zinc-200 transition-colors">dboreyko@crimsonua.edu</a>
            <a href="https://linkedin.com/in/dimitryboreyko" target="_blank" rel="noreferrer" className="hover:text-zinc-200 transition-colors">LinkedIn</a>
            <a href="https://github.com/dboreyko" target="_blank" rel="noreferrer" className="hover:text-zinc-200 transition-colors">GitHub</a>
            <a href="https://youtube.com/@thermal5524" target="_blank" rel="noreferrer" className="hover:text-zinc-200 transition-colors">YouTube</a>
            <a href="/#contact" className="hover:text-zinc-200 transition-colors">Resume</a>
          </div>
        </div>
      </footer>
    </div>
  );
}