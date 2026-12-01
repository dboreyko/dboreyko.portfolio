import { Link, useParams } from "react-router";
import { projects } from "./portfolioData";

export function CaseStudy() {
  const { projectId } = useParams();
  const project = projects.find(({ id }) => id === projectId);

  if (!project) {
    return (
      <section className="detail">
        <h1>Project not found</h1>
        <p><Link to="/#work">See selected work</Link></p>
      </section>
    );
  }

  return (
    <article className="detail">
      <Link className="back-link" to="/#work">Back to work</Link>
      <header className="detail-header">
        <h1>{project.title}</h1>
        <p className="lead">{project.summary}</p>
        <p className="detail-meta">
          {[project.role, project.year, project.state].filter(Boolean).join(" · ")}
        </p>
      </header>
      <section>
        <h2>What I did</h2>
        <p>{project.contribution}</p>
      </section>
      <section>
        <h2>{project.outcomeHeading}</h2>
        <p>{project.outcome}</p>
      </section>
      <section>
        <h2>Tools and materials</h2>
        <p>{project.tools.join(" · ")}</p>
      </section>
    </article>
  );
}
