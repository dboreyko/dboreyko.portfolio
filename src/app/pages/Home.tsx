import { Placeholder } from "../components/ui/Placeholder";
import { Link } from "react-router";
import { Video, ArrowRight, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

export function Home() {
  return (
    <div className="flex flex-col gap-16 md:gap-24 pb-12">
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
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
            <Video className="w-5 h-5 text-zinc-600" />
            <span className="text-xs text-zinc-600 font-medium">MP4 Video Placeholder</span>
          </div>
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

  const projects = [
    {
      id: "micro-drone",
      title: "Portable Micro Cinematic Drone",
      status: "Built & Tested (2026)",
      role: "Hardware & Systems Designer",
      methods: ["FPV", "UAV", "Li-ion", "PA6-CF", "Analog Video", "Flight Testing"],
      result: "Built a compact endurance-focused FPV platform and refined weight, power, and camera placement for stable cinematic flight.",
      summary: "Designed and tested a lightweight FPV cinematic drone using a PA6-CF frame, dual Li-ion power architecture, analog FPV operation, and a RunCam Thumb recording system.",
      image: "https://images.unsplash.com/photo-1776963638301-513cbd37eadd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXJib24lMjBmaWJlciUyMGFlcm9zcGFjZXxlbnwxfHx8fDE3NzkyMjQ0MzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      id: "airbrakes",
      title: "Airbrakes System — Alabama Rocketry",
      status: "Team Lead / Prototype Development (2025–2026)",
      role: "Mechanical Systems Lead",
      methods: ["Rocketry", "CAD", "Servo Actuation", "Arduino", "Fabrication", "Systems Integration"],
      result: "Advanced the system significantly under a compressed timeline and learned how mechanical design, electronics, safety requirements, and team coordination affect whether a system is competition-ready.",
      summary: "Led mechanical airbrake development after inheriting a delayed system mid-cycle. Worked through CAD revisions, printed prototypes, servo actuation, Arduino integration, tight-tolerance fitment, and integration constraints inside a rocket airframe.",
      image: "https://images.unsplash.com/photo-1778034499048-2723ed47a30b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2NrZXQlMjBsYXVuY2glMjBwYWR8ZW58MXx8fHwxNzc5MjI0NDMwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      id: "5-inch-fpv",
      title: "5-Inch FPV Freestyle Drone",
      status: "Built & Tested (2025)",
      role: "Builder & Pilot",
      methods: ["FPV", "Soldering", "ESCs", "Brushless Motors", "Flight Testing", "Analog Video"],
      result: "Achieved approximately 12-minute max flight time and around 1.3 miles tested range while building practical experience in wiring, tuning, repair, and real-world FPV flight.",
      summary: "Scratch-built an analog FPV quadcopter with ESCs, brushless motors, custom wiring, soldering, tuning, and flight testing.",
      placeholder: "flight footage pending"
    },
    {
      id: "autonomous-tracker",
      title: "Autonomous Quadcopter System",
      status: "Research / Pre-Build Phase",
      role: "Systems Integrator",
      methods: ["Autonomy", "Raspberry Pi", "OpenCV", "LiDAR", "Cube Orange+", "UAV Systems"],
      result: "Defined a staged development path for vision, tracking, gimbal/sensor integration, flight platform setup, and future autonomous behavior.",
      summary: "Early-stage autonomous UAV platform using Raspberry Pi 5, LiDAR, Cube Orange+ flight controller, and OpenCV research. Current focus is computer vision fundamentals, system architecture, and hardware planning before full integration.",
      placeholder: "system architecture diagram"
    }
  ];

  const archive = [
    {
      title: "Variable Power Supply Bench",
      desc: "Built a 48V / 10A variable bench power supply from an AC converter and step-down converter, integrating wiring, soldering, and circuit safety into a low-cost shop tool.",
      tags: ["Power Systems", "Soldering", "Wiring", "Circuit Safety"]
    },
    {
      title: "Engineering Portfolio Website",
      desc: "Designed and built this portfolio through Figma, front-end implementation, and AI-assisted iteration focused on technical storytelling and performance.",
      tags: ["Figma", "Front-End", "Documentation", "AI-Assisted Workflow"]
    },
    {
      title: "Custom Airsoft Accessories Business",
      desc: "Designed and sold airsoft-compatible launchers and BB accessories using Fusion 360, 3D printing, customer feedback, and small-scale production.",
      tags: ["Fusion 360", "3D Printing", "Product Design", "Small Business"]
    },
    {
      title: "ESP32 Camera Experiments",
      desc: "Experiments with ESP32 camera setup, debugging, embedded hardware, and basic wireless video workflow.",
      tags: ["ESP32", "Embedded", "Camera", "Debugging"]
    },
    {
      title: "CAD Experiments",
      desc: "Additional Fusion 360 designs, prototype mechanisms, 3D-printed parts, and mechanical design studies.",
      tags: ["Fusion 360", "CAD", "3D Printing", "Prototyping"]
    },
    {
      title: "Drone Repairs & Older Builds",
      desc: "Repair work, tuning, wiring fixes, frame experiments, and smaller FPV platform testing.",
      tags: ["FPV", "Repair", "Tuning", "Wiring"]
    }
  ];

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
  const categories = [
    {
      title: "Aerospace / UAV Systems",
      skills: ["FPV drone building & tuning", "UAV systems integration", "Flight testing", "Analog video systems", "Flight controllers", "Endurance & weight optimization"]
    },
    {
      title: "Mechanical / Fabrication",
      skills: ["Fusion 360 (5+ years)", "3D printing & prototyping", "PA6-CF / carbon-fiber-related fabrication", "Mechanical mechanisms", "Servo linkages", "Tight-tolerance fitment"]
    },
    {
      title: "Electronics / Embedded",
      skills: ["Soldering & wiring", "ESC & brushless motor integration", "Power distribution", "Arduino / C++ basics", "Raspberry Pi hardware", "LiDAR & sensor integration", "Basic PCB layout and circuit diagrams"]
    },
    {
      title: "Software / Tools",
      skills: ["Python", "C++ / Arduino", "OpenCV learning", "Excel", "AI-assisted front-end iteration", "Technical documentation"]
    },
    {
      title: "Languages",
      skills: ["English — Native", "Russian — Fluent", "Spanish — Conversational", "Japanese — Basic"]
    }
  ];

  return (
    <section id="skills" className="scroll-mt-24 space-y-6">
      <h2 className="text-lg font-medium tracking-tight text-zinc-100 border-b border-zinc-900 pb-3">
        Technical Capabilities & Languages
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-10 gap-x-8">
        {categories.map((cat, i) => (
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
  const experiences = [
    {
      role: "Aerospace Engineering Student",
      org: "University of Alabama",
      meta: "STEM Path to MBA, Honors College",
      date: "Present"
    },
    {
      role: "Airbrakes Team Lead — Mechanical Systems",
      org: "Alabama Rocketry Association",
      meta: "IREC / Rocketry Development",
      date: "2025 - 2026"
    },
    {
      role: "Member",
      org: "AIAA",
      meta: "American Institute of Aeronautics and Astronautics",
      date: "Present"
    },
    {
      role: "Lived and studied independently in Sapporo, Japan",
      org: "Study Abroad — Hokkaido International School",
      date: "2024 - 2025"
    },
    {
      role: "CourseCo mechanic & outdoor service, window/solar cleaning venture, and restaurant operations experience",
      org: "Work / Business Experience",
      date: "2023 - 2024"
    },
    {
      role: "Public speaking / youth mentoring and 100+ hours with Council on Aging",
      org: "Leadership & Volunteering",
      date: "2021 - Present"
    }
  ];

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
        {[
          { title: "Flight Footage — Micro Drone DVR to HD Comparison", placeholder: "Flight Footage" },
          { title: "Test Log — Airbrakes Mechanism Fitment Review", placeholder: "Test Log" },
          { title: "Build Log — 5-Inch Quadcopter Build Timelapse", placeholder: "Build Log" },
          { title: "Design Notes — Autonomous Quadcopter System Architecture", placeholder: "Design Notes" }
        ].map((vid, i) => (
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