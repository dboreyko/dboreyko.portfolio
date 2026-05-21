import { Link } from "react-router";
import { ArrowRight, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { Placeholder } from "../components/ui/Placeholder";
import { archive, experiences, mediaItems, projects, skillCategories } from "./portfolioData";

function DevelopmentNotice() {
  return (
    <section className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-6 py-7 md:px-8 md:py-9">
      <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-amber-300/90">Early development notice</p>
      <h2 className="mt-2 text-2xl md:text-3xl font-semibold tracking-tight text-amber-100">This portfolio is in active early development.</h2>
      <p className="mt-3 max-w-3xl text-sm md:text-base leading-relaxed text-amber-100/80">
        Many project entries currently use placeholders for photos, videos, documentation, and detailed engineering write-ups while builds are still being tested and published.
      </p>
    </section>
  );
}

export function Home() {
  return (
    <div className="flex flex-col gap-16 md:gap-24 pb-12">
      <DevelopmentNotice />
      <HeroSection />
      <ProjectsSection />
      <SkillsSection />
      <ExperienceSection />
      <MediaSection />
    </div>
  );
}

function HeroSection() {
  return (
    <section className="flex flex-col md:flex-row gap-10 md:gap-16 items-start pt-8 pb-4">
      <div className="flex-1 w-full space-y-6">
        <div className="space-y-4">
          <p className="text-[11px] font-medium text-zinc-400 tracking-widest uppercase">
            Airbrakes Team Lead • FPV Pilot • CAD / Fabrication / Embedded Systems
          </p>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight text-zinc-100 leading-tight">
            Aerospace Engineering &<br className="hidden md:block" /> UAV Systems
          </h1>
          <p className="text-zinc-400 text-base leading-relaxed max-w-lg">
            Aerospace Engineering student at The University of Alabama focused on UAV platforms, FPV flight systems, hardware prototyping, rocketry mechanisms, and early-stage autonomous systems.
          </p>
        </div>
        
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <a href="#projects" className="rounded-md bg-zinc-200 px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-white transition-colors">
            View Projects
          </a>
          <a href="#contact" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors ml-1">
            Resume
          </a>
          <a href="https://linkedin.com/in/dimitryboreyko" target="_blank" rel="noreferrer" className="text-sm font-medium text-zinc-500 hover:text-zinc-300 transition-colors ml-3">
            LinkedIn
          </a>
          <a href="https://github.com/dboreyko" target="_blank" rel="noreferrer" className="text-sm font-medium text-zinc-500 hover:text-zinc-300 transition-colors">
            GitHub
          </a>
        </div>
      </div>

      <div className="w-full md:w-[420px] lg:w-[480px] shrink-0 flex flex-col gap-3">
        <div className="text-xs font-medium text-zinc-400">
          FPV Flight Testing
        </div>
        
        <div className="relative w-full aspect-[4/3] bg-zinc-900 rounded-lg overflow-hidden border border-zinc-800/50">
          <video
            className="h-full w-full object-cover"
            src="/drone_placeholder.mp4"
            autoPlay
            loop
            muted
            playsInline
            controls
          >
            Your browser does not support the video tag.
          </video>
        </div>

        <div className="text-[11px] text-zinc-500 leading-relaxed">
          Analog DVR and onboard camera footage from self-built FPV platforms.
        </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  const [showArchive, setShowArchive] = useState(false);

  return (
    <section id="projects" className="scroll-mt-24 space-y-8">
      <h2 className="text-lg font-medium tracking-tight text-zinc-100 border-b border-zinc-900 pb-3">
        Selected Projects
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
        {projects.map((p) => (
          <div key={p.id} className="flex flex-col group">
            <div className="w-full aspect-[16/10] bg-zinc-900 rounded-md overflow-hidden border border-zinc-800/50 mb-6">
              {p.image ? (
                <img src={p.image} alt={p.title} className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity" />
              ) : (
                <Placeholder label={p.placeholder || "Media"} type={p.methods.includes("CAD") ? 'cad' : 'photo'} className="h-full border-none" />
              )}
            </div>
            
            <div className="flex-1 flex flex-col items-start">
              <h3 className="text-xl font-medium text-zinc-100 mb-3">{p.title}</h3>
              
              <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-[12px] mb-5 pb-5 border-b border-zinc-900/50 w-full">
                <span className="text-zinc-300"><span className="text-zinc-500 font-medium mr-1.5">Role</span> {p.role}</span>
                <span className="text-zinc-300"><span className="text-zinc-500 font-medium mr-1.5">Status</span> {p.status}</span>
              </div>
              
              <div className="space-y-4 mb-6 flex-1">
                <div>
                  <h4 className="text-[11px] font-medium text-zinc-500 uppercase tracking-wider mb-1.5">What I Built / Worked On</h4>
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    {p.summary}
                  </p>
                </div>
                <div>
                  <h4 className="text-[11px] font-medium text-zinc-500 uppercase tracking-wider mb-1.5">Result / Lesson</h4>
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    {p.result}
                  </p>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-1.5 mb-6">
                {p.methods.map(tag => (
                  <span key={tag} className="text-[11px] text-zinc-400 bg-zinc-900/50 px-2 py-1 rounded">
                    {tag}
                  </span>
                ))}
              </div>

              <Link to={`/project/${p.id}`} className="mt-auto inline-flex items-center gap-2 text-sm font-medium text-zinc-300 hover:text-white transition-colors">
                Open Project
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="pt-8">
        <button 
          onClick={() => setShowArchive(!showArchive)}
          className="w-full flex items-center justify-center gap-2 py-3 px-4 border border-zinc-800/60 rounded-md text-sm font-medium text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/30 hover:border-zinc-700/50 transition-all"
        >
          {showArchive ? "Hide Archive" : "View More Projects"}
          {showArchive ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {showArchive && (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-top-4 duration-300">
            {archive.map((item, i) => (
              <div key={i} className="flex flex-col p-5 rounded-md border border-zinc-800/40 bg-zinc-900/10 hover:bg-zinc-900/30 transition-colors">
                <h4 className="text-sm font-medium text-zinc-200 mb-2">{item.title}</h4>
                <p className="text-[13px] text-zinc-400 leading-relaxed mb-4 flex-1">{item.desc}</p>
                
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {item.tags.map(tag => (
                    <span key={tag} className="text-[10px] text-zinc-500 bg-zinc-900/40 px-1.5 py-0.5 rounded">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3 text-[11px] font-medium text-zinc-500 mt-auto pt-4 border-t border-zinc-800/30">
                  <span className="hover:text-zinc-300 cursor-pointer transition-colors">Notes</span>
                  <span className="hover:text-zinc-300 cursor-pointer transition-colors">Photos</span>
                  <span className="hover:text-zinc-300 cursor-pointer transition-colors">Video</span>
                  <span className="hover:text-zinc-300 cursor-pointer transition-colors">CAD</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-24 space-y-6">
      <h2 className="text-lg font-medium tracking-tight text-zinc-100 border-b border-zinc-900 pb-3">
        Technical Capabilities & Languages
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-10 gap-x-8">
        {skillCategories.map((cat, i) => (
          <div key={i}>
            <h3 className="text-sm font-medium text-zinc-200 mb-3">{cat.title}</h3>
            <ul className="space-y-2">
              {cat.skills.map((skill, j) => (
                <li key={j} className="text-sm text-zinc-400 flex items-start gap-2">
                  <span className="text-zinc-600 mt-0.5 select-none">-</span>
                  <span className="leading-snug">{skill}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-24 space-y-6">
      <h2 className="text-lg font-medium tracking-tight text-zinc-100 border-b border-zinc-900 pb-3">
        Experience & Leadership
      </h2>

      <div className="space-y-6">
        {experiences.map((exp, i) => (
          <div key={i} className="flex flex-col md:flex-row md:items-baseline justify-between gap-1 md:gap-4">
            <div className="max-w-2xl">
              <h3 className="text-sm font-medium text-zinc-200">{exp.org}</h3>
              <p className="text-sm text-zinc-400 mt-1">{exp.role}</p>
              {exp.meta && <p className="text-[13px] text-zinc-500 mt-1">{exp.meta}</p>}
            </div>
            <span className="text-xs text-zinc-500 whitespace-nowrap mt-2 md:mt-0">{exp.date}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function MediaSection() {
  return (
    <section className="scroll-mt-24 space-y-6">
      <div>
        <h2 className="text-lg font-medium tracking-tight text-zinc-100 border-b border-zinc-900 pb-3">
          Build Logs & Documentation
        </h2>
        <p className="text-xs text-zinc-500 mt-3">
          Video links and project documentation will be added as each build is published.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {mediaItems.map((vid, i) => (
          <div key={i} className="group block rounded-md bg-zinc-900/20 border border-zinc-800/30 overflow-hidden">
            <div className="aspect-video bg-zinc-900/30 flex items-center justify-center p-2">
              <Placeholder label={vid.placeholder} type="youtube" className="h-full border-none bg-transparent" />
            </div>
            <div className="p-3 border-t border-zinc-800/30">
              <h3 className="text-[13px] font-medium text-zinc-400 leading-tight">{vid.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}