import { Link } from "react-router";
import { archive, projects } from "./portfolioData";

export function Work() {
  return (
    <>
      <section className="page-hero"><p className="overline text-white/50">Selected projects</p><h1>Work</h1><p>Things I have designed, built, tested, repaired, or led.</p></section>
      <section className="bg-[#111] px-6 py-16 text-white md:px-[7.2vw] md:py-20">
        <div className="grid border-l border-t border-white/20 md:grid-cols-2">
          {projects.map((project, index) => (
            <Link key={project.id} to={`/project/${project.id}`} className="work-tile">
              <div className="flex justify-between text-xs uppercase tracking-widest text-zinc-500"><span>0{index + 1} · {project.role}</span><span>{project.status}</span></div>
              <h2>{project.title}</h2><p>{project.summary}</p><b>Open project ↗</b>
            </Link>
          ))}
        </div>
        <details className="more-work"><summary><span>More projects and earlier work</span><b>+</b></summary><div className="grid md:grid-cols-3">{archive.map((item) => <article key={item.title}><h3>{item.title}</h3><p>{item.desc}</p></article>)}</div></details>
      </section>
    </>
  );
}
