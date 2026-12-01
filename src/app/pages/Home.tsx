import { Link } from "react-router";
import { projects } from "./portfolioData";

export function Home() {
  return (
    <>
      <section className="intro">
        <h1>Dimitry Boreyko</h1>
        <p>
          I’m an aerospace engineering student at the University of Alabama.
          I design, build, and test drones and mechanical systems.
        </p>
      </section>

      <section aria-labelledby="work">
        <h2 id="work" tabIndex={-1}>Selected work</h2>
        <ul className="project-list">
          {projects.map((project) => (
            <li key={project.id} className="project-row">
              <h3><Link to={`/project/${project.id}`}>{project.title}</Link></h3>
              <p className="project-meta">
                {project.year ? `${project.year} · ${project.state}` : project.state}
              </p>
              <p className="project-summary">{project.summary}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
