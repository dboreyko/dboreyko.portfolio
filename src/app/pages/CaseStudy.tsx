import { useParams, Link } from "react-router";
import { ChevronLeft } from "lucide-react";
import { Placeholder } from "../components/ui/Placeholder";

const projectDB: Record<string, any> = {
  "micro-drone": {
    title: "Portable Micro Cinematic Drone",
    status: "Active",
    date: "2026",
    summary: "Lightweight FPV cinematic drone using a PA6-CF frame, dual Li-ion power architecture, analog FPV operation, and RunCam Thumb recording. Designed for compact endurance flight and stable cinematic footage.",
    tags: ["FPV", "UAV", "Li-ion", "PA6-CF", "Analog Video"],
    problem: "Existing cinematic FPV drones are either too large to be truly portable for field operations, or too small to carry high-quality recording equipment with adequate flight times.",
    constraints: ["Sub-250g target weight", "Must carry external HD camera (RunCam)", "Minimum 8-minute endurance", "High durability for field crashes"],
    designProcess: "Evaluated multiple frame materials before selecting PA6-CF for its stiffness-to-weight ratio. Calculated thrust requirements and selected motors optimized for Li-ion cell discharge rates rather than standard LiPo packs.",
    techStack: ["Betaflight", "PA6-CF Frame", "Li-ion 18650 Cells", "RunCam Thumb Pro", "Analog VTX"],
    iterations: [
      "V1: Standard carbon frame, too heavy, poor flight time.",
      "V2: Switched to PA6-CF, optimized motor kv for Li-ion packs, yielding +40% endurance."
    ],
    failures: "Initial wiring gauge was too thin for peak current draw, causing voltage sag and early low-battery warnings. Re-wired with thicker gauge and optimized soldering joints.",
    results: "Achieved targeted flight time. Smooth footage acquisition. Frame survived 10+ hard field crashes with no structural failure.",
    youtubeLink: true,
  },
  "airbrakes": {
    title: "Airbrakes System — Alabama Rocketry",
    status: "Completed Prototype",
    date: "2025–2026",
    summary: "Led mechanical airbrake development after inheriting a delayed system mid-cycle. Advanced CAD, prototyping, servo actuation, Arduino integration, tight-tolerance fitment, and carbon fiber-compatible fabrication.",
    tags: ["Rocketry", "CAD", "Servo Actuation", "Arduino"],
    problem: "Inherited a critically delayed airbrake mechanism mid-cycle that needed to integrate into a high-powered rocket payload section without compromising structural integrity.",
    constraints: ["Severe time constraints", "Strict space limitations within the airframe", "Must interface with existing flight computer", "High aerodynamic loading at deployment"],
    designProcess: "Conducted an immediate system audit. Scrapped overly complex linkages in favor of a direct-drive servo mechanism to increase reliability. Transitioned to 3D printed prototyping for rapid fit-checks before final fabrication.",
    techStack: ["Fusion 360", "Arduino", "High-Torque Servos", "Carbon Fiber", "3D Printing (PETG)"],
    iterations: [
      "Prototype 1: Fitment test, tolerances too loose causing binding.",
      "Prototype 2: Adjusted tolerances, verified servo throw limits.",
      "Final: Carbon fiber compatible integration."
    ],
    failures: "System did not fully qualify for flight due to timeline limitations inherited at the start. However, the mechanism itself was successfully bench-tested.",
    results: "Advanced a dead project to a functional bench prototype. Learned crucial lessons about system integration, inheriting technical debt, and managing deadlines.",
    youtubeLink: false,
  }
};

export function CaseStudy() {
  const { projectId } = useParams();
  
  const data = projectDB[projectId as string] || {
    title: "Project Documentation",
    status: "Archived",
    date: "202X",
    summary: "Technical documentation currently unavailable.",
    tags: ["Archived"],
    problem: "Data not found.",
    constraints: ["N/A"],
    designProcess: "N/A",
    techStack: ["N/A"],
    iterations: ["N/A"],
    failures: "N/A",
    results: "N/A"
  };

  return (
    <div className="max-w-3xl mx-auto w-full pb-12">
      <Link to="/#projects" className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-500 hover:text-zinc-100 transition-colors mb-10">
        <ChevronLeft className="w-4 h-4" /> Back to Projects
      </Link>

      <header className="mb-10">
        <div className="flex items-center gap-3 text-xs text-zinc-500 mb-4">
          <span>{data.date}</span>
          <span className="text-zinc-700">•</span>
          <span>{data.status}</span>
        </div>
        
        <h1 className="text-2xl md:text-3xl font-medium tracking-tight text-zinc-100 mb-4">
          {data.title}
        </h1>
        
        <p className="text-base text-zinc-400 leading-relaxed max-w-2xl">
          {data.summary}
        </p>
      </header>

      <div className="rounded-md overflow-hidden bg-zinc-900/50 mb-14">
        <Placeholder label="Primary System Media" type="cad" aspectRatio="aspect-video" className="border-none" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14">
        
        {/* Left Column: Tech details */}
        <div className="md:col-span-4 space-y-8 order-2 md:order-1">
          <div>
            <h3 className="text-sm font-medium text-zinc-200 mb-3">Technical Stack</h3>
            <ul className="space-y-1.5">
              {data.techStack.map((tech: string, i: number) => (
                <li key={i} className="text-sm text-zinc-400">
                  {tech}
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="text-sm font-medium text-zinc-200 mb-3">Core Constraints</h3>
            <ul className="space-y-1.5 text-sm">
              {data.constraints.map((c: string, i: number) => (
                <li key={i} className="text-zinc-400 flex items-start gap-2">
                  <span className="text-zinc-600 mt-0.5">-</span> {c}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Column: Narrative */}
        <div className="md:col-span-8 space-y-10 order-1 md:order-2">
          
          <section className="space-y-3">
            <h2 className="text-lg font-medium text-zinc-100">Problem Statement</h2>
            <p className="text-zinc-400 text-sm leading-relaxed">
              {data.problem}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-medium text-zinc-100">Design Process</h2>
            <p className="text-zinc-400 text-sm leading-relaxed">
              {data.designProcess}
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-medium text-zinc-100">Iterations & Failures</h2>
            <div className="bg-zinc-900/30 rounded-md p-5 space-y-5">
              <div>
                <h4 className="text-sm font-medium text-zinc-200 mb-2">Critical Challenges</h4>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {data.failures}
                </p>
              </div>
              
              <div className="border-t border-zinc-800/40 pt-4">
                <h4 className="text-sm font-medium text-zinc-200 mb-2">Iteration Log</h4>
                <ul className="space-y-1.5 text-sm text-zinc-400">
                  {data.iterations.map((iteration: string, i: number) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-zinc-600 shrink-0">{i+1}.</span>
                      <span className="leading-relaxed">{iteration}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-medium text-zinc-100">Results</h2>
            <p className="text-zinc-400 text-sm leading-relaxed">
              {data.results}
            </p>
          </section>

          {data.youtubeLink && (
            <section className="space-y-3 pt-6 border-t border-zinc-900/50">
              <h2 className="text-lg font-medium text-zinc-100">Video Documentation</h2>
              <div className="rounded-md overflow-hidden bg-zinc-900/30">
                <Placeholder label="YouTube Embed Slot" type="youtube" aspectRatio="aspect-video" className="border-none" />
              </div>
            </section>
          )}

        </div>
      </div>
    </div>
  );
}