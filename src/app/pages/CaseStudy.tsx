import { useParams, Link } from "react-router";
import { ChevronLeft } from "lucide-react";
import { Placeholder } from "../components/ui/Placeholder";

import { caseStudyProjects, fallbackCaseStudy } from "./portfolioData";

export function CaseStudy() {
  const { projectId } = useParams();
  
  const data = caseStudyProjects[projectId as string] ?? fallbackCaseStudy;

  return (
    <div className="min-h-screen w-full bg-[#09090b] px-6 pb-20 pt-36 text-zinc-300">
      <div className="mx-auto max-w-3xl">
      <Link to="/work" className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-500 hover:text-zinc-100 transition-colors mb-10">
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
